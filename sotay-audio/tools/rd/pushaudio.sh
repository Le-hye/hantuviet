cd /home/claude/hv
n=$(find sotay-audio -name '*.raw.mp3'|wc -l); [ "$n" = 0 ] || { echo RAW $n; exit 1; }
(cat sotay-audio/idx.txt; git status --short --untracked-files=all | grep -o '[^/]*\.mp3$' | sed 's/\.mp3$//') | LC_ALL=C sort -u > /home/claude/idx.new && mv /home/claude/idx.new sotay-audio/idx.txt
git add --sparse sotay-audio/idx.txt $(git status --short --untracked-files=all | awk '{print $2}' | grep '\.mp3$')
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1

Co-Authored-By: Claude <noreply@anthropic.com>"
git push -q origin HEAD:main 2>&1 | grep -iv moved | grep -v Le-hye
wc -l < sotay-audio/idx.txt; git status --short | wc -l
