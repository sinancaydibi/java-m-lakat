"""kaynak/ içindeki dosyaları tek bir java-zindani.html dosyasında birleştirir."""
import re, pathlib
k = pathlib.Path(__file__).parent
h = (k / "index.html").read_text("utf8")
h = h.replace('<link rel="stylesheet" href="oyun.css">', "<style>\n" + (k / "oyun.css").read_text("utf8") + "</style>")
h = re.sub(r'<script src="(\w+\.js)"></script>', lambda m: "<script>\n" + (k / m[1]).read_text("utf8") + "</script>", h)
(k.parent / "java-zindani.html").write_text(h, "utf8")
