const args=process.argv.slice(2);
const arg=(name)=>{const i=args.indexOf(`--${name}`);return i<0?"":args[i+1];};
const title=arg("title"), description=arg("description"), url=arg("url");
if(!title||!url){console.error('Usage: npm run notify -- --title "Title" --description "Summary" --url "https://..."');process.exit(1);}
if(!process.env.SITE_URL||!process.env.NOTIFY_SECRET){console.error("Set SITE_URL and NOTIFY_SECRET.");process.exit(1);}
const r=await fetch(`${process.env.SITE_URL.replace(/\/$/,"")}/api/notify`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${process.env.NOTIFY_SECRET}`},body:JSON.stringify({title,description,url})});
const data=await r.json();if(!r.ok){console.error(data);process.exit(1);}console.log(`Sent ${data.sent} of ${data.total} notifications.`);
