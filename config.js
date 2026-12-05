// Leave empty for PRACTICE sign-in. For real accounts paste your Supabase values
// (anon / publishable key only, NEVER the secret key).
window.LX_CONFIG = { supabaseUrl: "", supabaseKey: "", aiAssist: false, /* set true after you deploy the ai-assist function (see README) */ center: [-14.80, 24.80],
  // Approximate town points: check them on the map and correct if needed
  towns: [ {name:"Kaoma",p:[-14.80,24.80],cars:2}, {name:"Luampa",p:[-15.05,24.4167],cars:1}, {name:"Nkeyema",p:[-14.8508,25.1493],cars:1} ],
  // Your own compound names. Example (remove the // and use the real point from the map):
  // places: [ {name:"My Compound", p:[-14.7950,24.8050]} ],
  places: [] };
