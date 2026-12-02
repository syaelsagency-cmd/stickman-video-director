"""Mix narration + Easy Lemon bed + sparse B9 action cues, then mux with the silent render."""
import json, subprocess, pathlib

D = pathlib.Path(__file__).resolve().parent
plan = json.loads((D / 'plan.json').read_text())
TOTAL, LEAD = plan['total'], plan['lead']
LIB = D / 'audio/lib/audio'
FILES = {
    'coins': LIB / 'kenney-rpg/handleCoins.ogg',
    'select': LIB / 'kenney-interface/select_002.ogg',
    'click': LIB / 'kenney-interface/click_002.ogg',
    'confirm': LIB / 'kenney-interface/confirmation_001.ogg',
}
# input 0 = silent video, 1 = narration, 2 = music, 3.. = sfx
inputs = ['-i', str(D / 'video_silent.mp4'), '-i', str(D / 'audio/narration.mp3'), '-i', str(LIB / 'music/bgm-easy-lemon.mp3')]
norm = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo'
filt = [
    f"[1:a]{norm},adelay={int(LEAD * 1000)}:all=1,apad=whole_dur={TOTAL}[voice]",
    f"[2:a]{norm},atrim=0:{TOTAL},asetpts=N/SR/TB,volume=0.085,afade=t=in:st=0:d=1.0,afade=t=out:st={TOTAL - 3.0}:d=3.0[music]",
]
labels = ['[voice]', '[music]']
for k, ev in enumerate(plan['sfx']):
    inputs += ['-i', str(FILES[ev['id']])]
    filt.append(f"[{k + 3}:a]{norm},volume={ev['gain']},adelay={int(ev['t'] * 1000)}:all=1[s{k}]")
    labels.append(f'[s{k}]')
filt.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{TOTAL},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[mix]")
out = D / 'stickman-starting-early-9x16.mp4'
cmd = ['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(filt),
       '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', str(out)]
subprocess.run(cmd, check=True)
print('wrote', out)
