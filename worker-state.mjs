export function workerState(record,run,fresh,expectedRunId){
 if(!fresh)return 'unknown';
 if(!record)return 'unconfirmed';
 if(record.status==='completed')return 'completed';
 if(record.status==='reserved'&&run?.id===expectedRunId&&run.status==='in_progress'&&record.run_id===run.id&&(!record.run_attempt||String(run.run_attempt)===String(record.run_attempt)))return 'working';
 if(record.status==='reserved')return 'unknown';
 return 'held';
}
export function applyWorkerState(worker,state,time){
 const active=state==='working';
 worker.arms.forEach((arm,j)=>{arm.rotation.x=active?Math.sin(time*.008+j)*.18:0});
 worker.p.userData.state=state;
}
