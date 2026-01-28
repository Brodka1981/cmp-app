const fs = require('fs');
const mergePatch = require('json-merge-patch');
 
let files = fs.readdirSync('apps/',{
  recursive : true
});
 
const languages  = ["it","en","zu_it","zu_en"];

for (let i = 0; i < languages.length; i++) {
  const lang = languages[i];  
  const langFiles = files.filter(f=> f.endsWith(`/${lang}.json`))
  console.warn(langFiles);
  if(langFiles.length>0){
  const mergedFile = langFiles.map(langFile => {
    while(langFile.indexOf("\\")>=0){
      langFile = langFile.replace("\\","/");
    }
    const fileContents = fs.readFileSync(`apps/${langFile}`, 'utf8');
    return JSON.parse(fileContents);
  }).reduce((a, b) => mergePatch.apply(a, b));
  fs.writeFileSync(`apps/cmp-shell/src/assets/i18n/mono_${lang}.json`, JSON.stringify(mergedFile),{
    flag:'w'
  });
}
  
}