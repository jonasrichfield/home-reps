const videos = [
['C_rKOIJTB6A','Leslie Walk Concert','Walk at Home',15,'Walk'],
['kJPZyGhdOqo','Dance for Non-Dancers','Lucy Wyndham-Read',10,'Low impact'],
['NlVndT8-B5U','Lunch Break Fast Walk','growwithjo',15,'Walk'],
['tYyNM9pmOlA','Fun Low-Impact Cardio','Body Project',10,'Low impact'],
['DAOpwijrqu0','Mamma Mia Walking Workout','YouTube',10,'Low impact'],
['WuQdMF4Ld9s','Full-Body No-Jump Cardio','MadFit',10,'Low impact'],
['zm8Z-63UoTo','Full-Body Dance Party','MadFit',15,'Dance'],
['JPNIPf32m1E','Leslie Family Mile','Walk at Home',15,'Walk'],
['IMurdR_YaWU','Apartment-Friendly Cardio','MadFit',10,'Low impact'],
['Jxyl2RYe1gs','Taylor Swift Dance Party','MadFit',15,'Dance'],
['DWen1FGLoxc','All-Standing Low-Impact Cardio','YouTube',10,'Low impact'],
['1vRto-2MMZo','No-Equipment Dance Party','MadFit',15,'Dance'],
['Nc_NZ3PXhE8','Fast Walk at Home','growwithjo',15,'Walk'],
['mJTinZE-ihs','Low-Impact-Friendly Dance HIIT','growwithjo',15,'Dance']
];
const moves = {
 press:['Dumbbell floor press','Dumbbells','8–12','Keep knees bent and lower the upper arms gently to the floor.'],
 push:['Push-up','Bodyweight','6–10','Use a wall or your knees to make it easier. Keep your trunk steady.'],
 row:['Supported one-arm row','One dumbbell','8–12 / side','Brace the free hand on your thigh, hinge only as far as comfortable, and pull toward your hip.'],
 curl:['Dumbbell curl','Dumbbells','10–15','Keep elbows near your sides. No swinging.'],
 hammer:['Hammer curl','Dumbbells','10–15','Palms face in. Move slowly on the way down.'],
 raise:['Dumbbell lateral raise','Dumbbells','8–12','Use a light load, soft elbows and a comfortable height. Skip if the dumbbells are too heavy.'],
 tri:['Close-grip wall push-up','Bodyweight','8–12','Hands just inside shoulder width. Bend elbows back, not out.'],
 wall:['Wall push-up','Bodyweight','8–12','Keep your body in one line and step closer if you need less resistance.'],
 squat:['Bodyweight squat','Bodyweight','8–12','Sit between your hips only as far as comfortable. Keep your feet planted.'],
 goblet:['Goblet squat','One dumbbell','8–12','Hold one weight close to your chest. Switch to bodyweight if needed.'],
 split:['Supported split squat','Bodyweight','6–10 / side','Use the wall for balance and work in a short, comfortable range.'],
 reverse:['Supported reverse step-back','Bodyweight','6–10 / side','Step back softly, keeping most of the weight on your front foot. Use the wall if needed.'],
 bridge:['Glute bridge','Bodyweight','10–15','Lift from the hips; stop before your lower back arches.'],
 calf:['Standing calf raise','Bodyweight','12–18','Use the wall for balance. Pause briefly at the top.'],
 hip:['Side-lying leg raise','Bodyweight','8–12 / side','Lie on your side and raise the top leg without rolling the pelvis back.'],
 clam:['Clamshell','Bodyweight','8–12 / side','Keep feet together and open the top knee without rolling your hips.'],
 heel:['Heel slide','Bodyweight','6–8 / side','Lie with knees bent and slide one heel slowly away while keeping your trunk still.'],
 bird:['Short-range bird dog','Bodyweight','5–8 / side','Start by sliding one foot back; add the opposite arm only if comfortable.'],
 march:['Easy standing march','Bodyweight','30–45 sec','Stay tall and keep the steps low and quiet.'],
 step:['Side step and tap','Bodyweight','30–45 sec','Step side to side gently without pivoting hard.'],
 scap:['Shoulder blade squeeze','Bodyweight','8–10','Keep your shoulders relaxed as you lightly draw the blades together.'],
 ankle:['Ankle rocks','Bodyweight','8–10 / side','At a wall, gently shift your knee toward the toes while staying on your heel.'],
 breath:['Slow relaxed breathing','Bodyweight','45–60 sec','Stand or lie comfortably and take slow, easy breaths.'],
 reach:['Wall slide','Bodyweight','6–10','Slide your arms up only to a comfortable height, without arching.'],
 balance:['Supported single-leg balance','Bodyweight','20 sec / side','Stand near a wall with a soft knee and touch it if needed.'],
 side:['Side steps with a pause','Bodyweight','8 / side','Keep your steps short and pause with both feet planted.'],
 marchiso:['Supported knee lift','Bodyweight','6–8 / side','Hold a wall lightly, lift a knee a little and lower under control.'],
};
const raw = `Upper|Floor press & pull|0|press row curl wall
Lower|Squat and glutes|1|squat bridge calf hip
Easy|Reset and balance|3|step balance scap breath
Full|First full-body circuit|6|goblet press row bridge calf
Easy|Walk and loosen up|7|march ankle reach breath
Upper|Push and curl|5|push row hammer raise
Lower|Split stance|4|split bridge clam calf
Easy|Quiet holiday reset|10|march scap heel breath
Easy|Holiday easy movement|0|step ankle balance reach
Full|Press, pull & squat|11|squat press row calf heel
Easy|Light steps and posture|3|side marchiso reach breath
Upper|Floor press and arms|8|press row curl tri raise
Lower|Glute and calf day|12|goblet bridge hip calf
Easy|Mobility and control|1|ankle scap bird breath
Full|New Year's Eve circuit|9|split push row bridge curl
Easy|New Year's Day reset|7|march reach heel breath
Upper|Press and pull|2|press row hammer wall
Lower|Steady legs|5|goblet reverse bridge calf
Easy|Balance and easy steps|10|side balance ankle breath
Full|Strong basics|6|squat press row hip calf
Easy|Low-impact recharge|0|step reach clam breath
Upper|Upper-body ladder|11|push row curl raise tri
Lower|Split squat and glutes|4|split bridge hip calf
Easy|Light feet, easy core|3|march heel scap balance
Full|Tempo and control|13|goblet press row bridge heel
Easy|Walk and reset|7|side ankle reach breath
Upper|Floor work and arms|8|press row hammer raise wall
Lower|Leg stability|2|reverse squat calf clam
Easy|Easy mobility|1|step scap bird ankle
Full|Home strength circuit|9|split push row bridge calf
Easy|Control and posture|10|marchiso reach heel breath
Upper|Slow upper reps|5|press row curl tri
Lower|Glutes and single-leg work|12|goblet split bridge hip calf
Easy|Gentle movement|7|step ankle balance scap
Full|Mid-month full body|6|squat press row clam curl
Easy|Walk and breathe|0|march reach bird breath
Upper|Press and arms|11|push row hammer raise wall
Lower|Step back and bridge|4|reverse bridge hip calf heel
Easy|Reset and balance|3|side scap balance breath
Full|Full-body at home|13|goblet press row bridge calf
Easy|Quiet cardio and mobility|10|step marchiso reach ankle
Upper|Upper-body closeout|8|press row curl raise tri
Lower|Finish with steady legs|2|split squat clam calf
Easy|Low-impact recovery|1|march heel balance reach
Full|January final circuit|9|goblet push row bridge hammer
Easy|Cool down the month|7|side ankle scap breath`.split('\n');
const plan=raw.map((line,i)=>{const [kind,title,vid,ex]=line.split('|'); const date=new Date(Date.UTC(2026,11,17+i)).toISOString().slice(0,10);return {date,kind,title,vid:+vid,ex:ex.split(' ')};});
