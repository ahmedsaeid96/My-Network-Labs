# بناء ملفات حلقة غودل

كل حاجة متولّدة من `scenes.py` (السكريبت بالعامية).

```bash
cd godel-video/build
python3 make_script.py                      # ← ../godel-script-ammiya.md
python3 make_timeline.py animatic /tmp/w    # ← timeline-animatic.json
python3 make_timeline.py paper /tmp/w       # ← timeline-paper.json (مشاهد الورقة والقلم بس)
NODE_PATH=$(npm root -g) node render.js /tmp/w/timeline-animatic.json /tmp/w/fa 10 4
NODE_PATH=$(npm root -g) node render.js /tmp/w/timeline-paper.json /tmp/w/fp 15 4
ffmpeg -framerate 10 -i /tmp/w/fa/%06d.jpg -c:v libx264 -pix_fmt yuv420p ../output/godel-animatic.mp4
ffmpeg -framerate 15 -i /tmp/w/fp/%06d.jpg -c:v libx264 -pix_fmt yuv420p ../output/godel-paper-guide.mp4
```

الخطوط في `fonts/` (Cairo وAref Ruqaa وAmiri) من Google Fonts برخصة OFL.
