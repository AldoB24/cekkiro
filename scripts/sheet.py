import sys,glob,re
from PIL import Image, ImageDraw
files=sorted(glob.glob('out/stills/t*.png'), key=lambda p: float(re.sub(r'.*/t','',p)[:-4].replace('_','.')))
cols=4; per=8
for si in range(0,len(files),per):
    chunk=files[si:si+per]
    ims=[Image.open(p) for p in chunk]
    w,h=ims[0].size
    rows=(len(ims)+cols-1)//cols
    sheet=Image.new('RGB',(w*cols,(h+30)*rows),'white')
    d=ImageDraw.Draw(sheet)
    for i,(im,p) in enumerate(zip(ims,chunk)):
        x,y=(i%cols)*w,(i//cols)*(h+30)
        sheet.paste(im,(x,y+30)); d.text((x+8,y+8),p.split('/')[-1],fill='black')
    sheet.save(f'out/sheet{si//per}.png'); print(f'out/sheet{si//per}.png', sheet.size)
