// Capitalização editorial de texto, sem modificar URLs, normas, código ou dados do aluno.
export function capitalizeAfterColon(text){
  if(/https?:\/\//i.test(text))return text;
  return text.replace(/(:\s+)(\p{Ll})/gu,(_,prefix,letter)=>prefix+letter.toLocaleUpperCase('pt-BR'));
}
export function reviewVisibleCopy(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode())){
    if(node.parentElement?.closest('textarea,input,pre,code,script,style,[contenteditable],[data-user-content]'))continue;
    const corrected=capitalizeAfterColon(node.nodeValue);
    if(corrected!==node.nodeValue)node.nodeValue=corrected;
  }
}
