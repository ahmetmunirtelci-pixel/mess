# Fügt das gebündelte JavaScript in src/index.html ein und schreibt die fertige App nach ../index.html
h = open('src/index.html', encoding='utf-8').read()
js = open('build/app.js', encoding='utf-8').read().replace('</script', '<\\/script')
open('../index.html', 'w', encoding='utf-8').write(h.replace('/*APP*/', js))
print('index.html aktualisiert')
