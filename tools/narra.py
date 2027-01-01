"""Grava a narração com o Kokoro (voz pf_dora, português do Brasil, 1,25x) e gera js/falas.js.

Uso: python tools/narra.py <pasta com model.onnx e pf_dora.bin> [voz] [velocidade]
Precisa de: pip install kokoro-onnx soundfile, mais ffmpeg e node.
Modelo e vozes: huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX (licença Apache 2.0).
Os textos vêm de js/data.js; só entram os lugares das fases em FASES. As frases de aviso ficam em AVISOS.
"""
import base64, json, re, subprocess, sys
import numpy as np, onnxruntime as rt
from kokoro_onnx.tokenizer import Tokenizer

PASTA = sys.argv[1]; VOZ = sys.argv[2] if len(sys.argv) > 2 else 'pf_dora'; VEL = float(sys.argv[3]) if len(sys.argv) > 3 else 1.25
FASES = ['centro']
AVISOS = ['Vamos de novo! Você consegue.', 'Boto dourado!', 'Metade do lixo já foi! A névoa está sumindo.', 'Tudo limpo! Os botos agradecem.', 'Ímã de conchas!', 'Escudo de estrela!',
          'Asas de gaivota: pule duas vezes!', 'Trabalho em equipe!', 'Cada irmão numa placa para abrir o portão!', 'Bernardo chegou ao Marco!', 'Joaquim chegou ao Marco!',
          'Empate de campeões!', 'Bernardo venceu!', 'Joaquim venceu!', 'Primeiro cristal de luz!', 'Vocês ganharam a figurinha do Centro Histórico.', 'Você ganhou a figurinha do Centro Histórico.',
          'Vocês conseguiram o primeiro cristal de luz!', 'Você conseguiu o primeiro cristal de luz!',
          'Hora de descansar! Vamos beber água e brincar lá fora?']
# como se fala, quando a escrita engana a voz
FALA = {'Mussi': 'Mússi'}

d = json.loads(subprocess.check_output(['node', '-e', "const fs=require('fs');console.log(JSON.stringify(new Function(fs.readFileSync('js/data.js','utf8')+';return {LEVELS,LUGARES,PISTAS,MINIS,HISTORIA}')()))"]))
textos = [t for _, t in d['HISTORIA']] + AVISOS
for n, f in enumerate(d['LEVELS']):
    if f['id'] not in FASES: continue
    textos += [f['nome'], f['frase'], d['MINIS'][f['mini']]['como'], 'Próxima pista de Anita: ' + d['PISTAS'][n + 1]]
    for i in [f['id'], *re.findall(r'\*(\w+)', f['t'])]: textos += d['LUGARES'][i]
frases = []
for t in textos:
    for x in re.findall(r'[^.!?]+[.!?]*', t):
        x = re.sub(r'\.+$', '', x.strip())
        if x and x not in frases: frases.append(x)

tok = Tokenizer(); s = rt.InferenceSession(f'{PASTA}/model.onnx'); estilo = np.fromfile(f'{PASTA}/{VOZ}.bin', dtype=np.float32).reshape(-1, 1, 256); saida, total = {}, 0
for x in frases:
    dito = x if x[-1] in '!?' else x + '.'
    for a, b in FALA.items(): dito = dito.replace(a, b)
    k = tok.tokenize(tok.phonemize(dito, 'pt-br')); a = s.run(None, {'input_ids': [[0, *k, 0]], 'style': estilo[len(k)], 'speed': np.array([VEL], np.float32)})[0].ravel()
    v = np.flatnonzero(np.abs(a) > .012); a = a[max(0, v[0] - 720):v[-1] + 1900]; a = a / np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)) * .16; a = np.tanh(a * .95); a[-480:] *= np.linspace(1, 0, 480); total += a.size / 24000
    saida[x] = base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=a.astype('<f4').tobytes(), stdout=subprocess.PIPE, check=True).stdout).decode()
open('js/falas.js', 'w').write(f"'use strict';\n/* Gerado por tools/narra.py: voz {VOZ} do Kokoro a {VEL}x, uma gravação MP3 por frase. */\nvar FALAS = " + json.dumps(saida, ensure_ascii=False, indent=0) + ';\n')
print(len(saida), 'frases,', round(total), 's,', round(sum(map(len, saida.values())) / 1024), 'KB')
