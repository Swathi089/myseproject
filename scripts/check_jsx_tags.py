from pathlib import Path
p=Path('src/app/pages/customer/InstantBooking.tsx')
s=p.read_text()
lines=s.splitlines()
stack=[]
for i,l in enumerate(lines, start=1):
    # naive detection: opening <div (but not </div)
    if '<div' in l and '</div>' not in l:
        stack.append((i,l.strip()))
    # closing tag
    if '</div>' in l:
        if stack:
            stack.pop()
        else:
            print('Unmatched closing at',i,l.strip())

if stack:
    print('Unmatched openings (first 10):')
    for item in stack[:10]:
        print(item)
else:
    print('All div tags appear balanced (naive)')
print('\nTotal lines:', len(lines))
print('<div count:', s.count('<div'), ' </div> count:', s.count('</div>'))
