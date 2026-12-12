if(!customElements.get(EDITOR))customElements.define(EDITOR,SHFDMarkdownTableEditor);
if(!customElements.get(TAG))customElements.define(TAG,SHFDMarkdownTableCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return tx('card_name');},get description(){return tx('card_description');},preview:false});
console.info('SHFD Markdown Table Card '+VERSION+' loaded');
})();
