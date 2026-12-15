(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.KPQ_PROGRESS=api;
})(typeof window!=="undefined"?window:null,function(){
  const copyBest=best=>best&&typeof best==="object"?{score:best.score,total:best.total}:null;
  const validBest=best=>best===null||(best&&typeof best==="object"&&!Array.isArray(best)
    &&Number.isInteger(best.score)&&best.score>=0&&Number.isInteger(best.total)&&best.total>0&&best.score<=best.total);
  const unique=values=>[...new Set(Array.isArray(values)?values:[])];
  const ratio=best=>validBest(best)&&best?best.score/best.total:-1;
  const union=(left,right)=>unique([...(Array.isArray(left)?left:[]),...(Array.isArray(right)?right:[])]);

  function buildExport(S){
    return {
      app:"korporarchive",
      version:1,
      exportedAt:new Date().toISOString(),
      best:copyBest(S?.best),
      miss:Array.isArray(S?.miss)?[...S.miss]:[],
      saved:Array.isArray(S?.saved)?[...S.saved]:[]
    };
  }

  function parseImport(text,validIds){
    const fail=error=>({ok:false,data:null,dropped:0,error});
    let parsed;
    try{parsed=JSON.parse(text)}catch(e){return fail("ข้อความไม่ใช่ JSON ที่ถูกต้อง")}
    if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return fail("ข้อมูลนำเข้าต้องเป็น JSON object")
    if(parsed.app!=="korporarchive")return fail("ไฟล์นี้ไม่ใช่ข้อมูลของ korporarchive")
    if(parsed.version!==1)return fail("ไม่รองรับเวอร์ชันข้อมูลนี้")
    if(typeof parsed.exportedAt!=="string"||!Number.isFinite(Date.parse(parsed.exportedAt)))return fail("ไม่พบวันเวลาส่งออกที่ถูกต้อง")
    if(!Object.prototype.hasOwnProperty.call(parsed,"best")||!validBest(parsed.best))return fail("รูปแบบคะแนนสูงสุดไม่ถูกต้อง")
    if(!Array.isArray(parsed.miss)||parsed.miss.some(id=>typeof id!=="string"))return fail("รายการข้อผิดต้องเป็น array ของ id ข้อสอบ")
    if(!Array.isArray(parsed.saved)||parsed.saved.some(id=>typeof id!=="string"))return fail("รายการปักธงต้องเป็น array ของ id ข้อสอบ")
    if(!validIds||typeof validIds.has!=="function")return fail("ไม่สามารถตรวจสอบ id ข้อสอบได้")

    let dropped=0;
    const filterIds=values=>{
      const kept=[];
      const seen=new Set();
      for(const id of values){
        if(!validIds.has(id)){dropped++;continue}
        if(!seen.has(id)){seen.add(id);kept.push(id)}
      }
      return kept;
    };
    return {
      ok:true,
      data:{best:copyBest(parsed.best),miss:filterIds(parsed.miss),saved:filterIds(parsed.saved)},
      dropped,
      error:null
    };
  }

  function mergeProgress(S,data){
    const currentBest=validBest(S?.best)?S.best:null;
    const incomingBest=validBest(data?.best)?data.best:null;
    return {
      ...S,
      best:ratio(incomingBest)>ratio(currentBest)?copyBest(incomingBest):copyBest(currentBest),
      miss:union(S?.miss,data?.miss),
      saved:union(S?.saved,data?.saved)
    };
  }

  function replaceProgress(S,data){
    return {
      ...S,
      best:validBest(data?.best)?copyBest(data.best):null,
      miss:unique(data?.miss),
      saved:unique(data?.saved)
    };
  }

  return {buildExport,parseImport,mergeProgress,replaceProgress};
});
