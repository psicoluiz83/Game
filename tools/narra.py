"""Grava a narração e gera js/voz-<nome>.js, uma gravação MP3 por frase. Só grava o que ainda falta; --tudo refaz.

Uso: python tools/narra.py brian|thalita            vozes da Microsoft (pip install edge-tts)
     python tools/narra.py dora <pasta do Kokoro>   voz pf_dora a 1,25x (pip install kokoro-onnx; pasta com model.onnx e pf_dora.bin,
                                                    de huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX, licença Apache 2.0)
Precisa também de numpy, ffmpeg e node. Os textos vêm de js/data.js; as frases de aviso ficam em AVISOS.
"""
import asyncio, base64, json, os, re, subprocess, sys
import numpy as np

NOME = sys.argv[1]; ARQ = f'js/voz-{NOME}.js'
EDGE = {'brian': ('en-US-BrianMultilingualNeural', '+12%'), 'thalita': ('pt-BR-ThalitaMultilingualNeural', '+12%')}
AVISOS = ['Vamos de novo! Você consegue.', 'Boto dourado!', 'Metade do lixo já foi! A névoa está sumindo.', 'Tudo limpo! Os botos agradecem.', 'Ímã de conchas!', 'Escudo de estrela!',
          'Asas de gaivota: pule duas vezes!', 'Trabalho em equipe!', 'Cada criança numa placa para abrir o portão!', 'Chegou!', 'Toca aqui!',
          'Segure o pulo para planar com a pandorga!', 'Rodopie para espantar a névoa!', 'Chame o boto com o botão de ação!', 'O vento leva você para o alto!',
          'Isso mesmo!', 'Quase! Tente de novo.', 'A luz do Farol voltou!', 'Hora de descansar! Vamos beber água e brincar lá fora?']
# nenhuma frase leva nome de criança: os nomes são digitados por elas e aparecem só na tela
# como se fala, quando a escrita engana a voz
FALA = {'Mussi': 'Mússi', '126 metros': 'cento e vinte e seis metros', '3 mil metros': 'três mil metros', '10 metros': 'dez metros', '2 mil e 800': 'dois mil e oitocentos', '29 metros': 'vinte e nove metros'}

d = json.loads(subprocess.check_output(['node', '-e', "const fs=require('fs');console.log(JSON.stringify(new Function('Save','clamp',fs.readFileSync('js/data.js','utf8')+';return {LEVELS,LUGARES,PISTAS,MINIS,HISTORIA,HISTORIA_SO,FINAL,PERGUNTAS,ORDEM}')({d:{}},(v,a,b)=>Math.min(b,Math.max(a,v)))))"]))
textos = [t for _, t in d['HISTORIA'] + d['HISTORIA_SO'] + d['FINAL']] + AVISOS + [m['como'] for m in d['MINIS'].values()] + [f'Você conseguiu o {o} cristal de luz!' for o in d['ORDEM']] + [f'Vocês conseguiram o {o} cristal de luz!' for o in d['ORDEM']]
for n, f in enumerate(d['LEVELS']):
    textos += [f['nome'], f['frase']] + (['Próxima pista de Anita: ' + d['PISTAS'][n + 1]] if n + 1 < len(d['LEVELS']) else [])
    for i in ([f['id']] if f['id'] in d['LUGARES'] else []) + re.findall(r'\*(\w+)', f['t']): textos += d['LUGARES'][i]
    for per, _, certa, err in d['PERGUNTAS'][f['id']]: textos += [per, certa, *err]
frases = []
for t in textos:
    for x in re.findall(r'[^.!?]+[.!?]*', t):
        x = re.sub(r'\.+$', '', x.strip())
        if x and x not in frases: frases.append(x)


saida = {}
if os.path.exists(ARQ) and '--tudo' not in sys.argv:
    t = open(ARQ).read(); saida = {k: v for k, v in json.loads(t[t.index('= {') + 2:t.rindex('}') + 1]).items() if k in frases}
falta = [x for x in frases if x not in saida]

def dito(x):
    x = x if x[-1] in '!?' else x + '.'
    for a, b in FALA.items(): x = x.replace(a, b)
    return x

def guarda(x, a): # tira o silêncio das pontas, iguala o volume e comprime
    v = np.flatnonzero(np.abs(a) > .012); a = a[max(0, v[0] - 720):v[-1] + 1900]; a = a / np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)) * .16; a = np.tanh(a * .95); a[-480:] *= np.linspace(1, 0, 480)
    saida[x] = base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=a.astype('<f4').tobytes(), stdout=subprocess.PIPE, check=True).stdout).decode()

if NOME in EDGE:
    import edge_tts
    async def uma(x, vaga):
        async with vaga:
            for n in range(5):
                try:
                    b = b''.join([c['data'] async for c in edge_tts.Communicate(dito(x), EDGE[NOME][0], rate=EDGE[NOME][1], proxy=os.environ.get('HTTPS_PROXY')).stream() if c['type'] == 'audio'])
                    guarda(x, np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-'], input=b, stdout=subprocess.PIPE, check=True).stdout, np.float32).copy()); return
                except Exception as e:
                    if n == 4: print('não gravou:', x, type(e).__name__, str(e)[:120])
                    await asyncio.sleep(2 * n + 1)
    async def todas():
        vaga = asyncio.Semaphore(3); await asyncio.gather(*[uma(x, vaga) for x in falta])
    asyncio.run(todas())
elif falta:
    import onnxruntime as rt
    from kokoro_onnx.tokenizer import Tokenizer
    P = sys.argv[2]; tok = Tokenizer(); s = rt.InferenceSession(f'{P}/model.onnx'); estilo = np.fromfile(f'{P}/pf_dora.bin', dtype=np.float32).reshape(-1, 1, 256)
    for x in falta:
        k = tok.tokenize(tok.phonemize(dito(x), 'pt-br')); guarda(x, s.run(None, {'input_ids': [[0, *k, 0]], 'style': estilo[len(k)], 'speed': np.array([1.25], np.float32)})[0].ravel())
saida = {x: saida[x] for x in frases if x in saida}
open(ARQ, 'w').write(f"/* Gerado por tools/narra.py: narração de {NOME}. */\n(window.VOZES = window.VOZES || {{}}).{NOME} = " + json.dumps(saida, ensure_ascii=False, indent=0) + ';\n')
print(NOME, len(saida), 'de', len(frases), 'frases,', round(sum(len(v) for v in saida.values()) * .75 / 6000), 's,', round(sum(map(len, saida.values())) / 1024), 'KB')
