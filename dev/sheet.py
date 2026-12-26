import sys
from PIL import Image
im=[Image.open(f'shots/{x}.png').convert('RGB') for x in sys.argv[2:]];H=min(1050,max(i.height for i in im));o=Image.new('RGB',(sum(i.width+10 for i in im),H));x=0
for i in im:o.paste(i.crop((0,0,i.width,H)),(x,0));x+=i.width+10
o.save(sys.argv[1])
