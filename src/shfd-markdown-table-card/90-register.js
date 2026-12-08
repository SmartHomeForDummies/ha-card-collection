if(!customElements.get(EDITOR))customElements.define(EDITOR,SHFDMarkdownTableEditor);
if(!customElements.get(TAG))customElements.define(TAG,SHFDMarkdownTableCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,name:'SHFD Markdown-Tabelle',description:'Tabelle mit Entitäten, Templates, Matrix, Vorgaben, Farben und Icons.',preview:false});
console.info('SHFD Markdown Table Card 0.11.0 loaded');
})();
