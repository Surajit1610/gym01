export const navigation = [
 ["Home","#home"],["Programs","#programs"],["Trainers","#trainers"],["Membership","#membership"],["Contact","#contact"],
] as const;
export const contact: {address?:string; hours?:string; phone?:string; whatsapp?:string; directions?:string; instagram?:string} = {};
export const programs = [
 {name:"Strength Training", image:"strength-session", level:"All levels", description:"Learn the fundamentals or build on your lifts with free weights, racks and resistance equipment."},
 {name:"Cardio & Endurance", image:"cardio", level:"All levels", description:"Build stamina through steady sessions and intervals you can scale to your pace."},
 {name:"Functional Training", image:"functional", level:"All levels", description:"Practise carrying, hinging and lifting with movements that transfer to everyday life."},
 {name:"Personal Training", image:"personal", level:"Individual coaching", description:"Work one-to-one on technique, exercise selection and a routine that fits your goals."},
 {name:"Group Fitness", image:"group", level:"All levels", description:"Train alongside others in coach-led sessions with options for different experience levels."},
 {name:"Mobility & Flexibility", image:"mobility", level:"Beginner friendly", description:"Take time to work on controlled movement and range of motion."},
] as const;
export const zones = [
 {name:"Strength & free weights",image:"strength",description:"Racks, benches and free weights for practising the basics and progressing your lifts."},
 {name:"Cardio & endurance",image:"zone-cardio",description:"Set your pace with a steady session or work through a timed interval."},
 {name:"Functional & group training",image:"zone-functional",description:"Open floor space for movement drills, circuits and coach-led sessions."},
] as const;
export const trainers = [
 {specialty:"Strength coaching",image:"coach-1",bio:"Technique practice, foundational lifts and progressive strength training."},
 {specialty:"Functional training",image:"coach-2",bio:"Movement fundamentals and conditioning that can adapt to your experience."},
 {specialty:"Mobility & group fitness",image:"coach-3",bio:"Accessible group sessions with space to practise controlled movement."},
] as const;
export const plans = [
 {name:"Monthly",term:"1 month",price:2499,note:"A shorter commitment while you find your routine."},
 {name:"Quarterly",term:"3 months",price:6499,note:"Three months to settle into a regular training schedule."},
 {name:"Annual",term:"12 months",price:19999,note:"A full year of gym access in one membership term."},
] as const;
export const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] as const;
export const classNames = ["Lifting Fundamentals","Interval Run","Functional Circuit","Coached Technique","Group Conditioning","Mobility Flow"] as const;
export const schedule = [
 [[0,"7:00 AM",45,0],[4,"6:30 PM",45,2]], [[1,"7:30 AM",40,1],[5,"6:00 PM",40,2]],
 [[2,"7:00 AM",45,1],[0,"6:30 PM",50,0]], [[5,"8:00 AM",40,2],[1,"6:00 PM",45,1]],
 [[0,"7:00 AM",50,0],[4,"6:30 PM",45,2]], [[2,"9:00 AM",45,1],[4,"11:00 AM",45,2]], [[5,"9:30 AM",40,2]],
] as const;
export const faqs = [
 ["Can beginners join the gym?","Yes. Start with an exercise you feel comfortable learning and build up at your own pace. The program guide shows options for beginners."],
 ["What are the membership charges?","The membership section shows example prices in INR. Current rates, applicable taxes and fees are pending confirmation."],
 ["Is personal training available?","One-to-one coaching appears in the demonstration program guide. Availability and trainer details are pending confirmation."],
 ["Are group fitness classes included?","The schedule shows example classes. Plan inclusions and class access are pending confirmation."],
 ["What are the gym opening hours?","Opening hours are pending confirmation. They will appear in the contact section once available."],
 ["Can I book a free trial?","You can try the booking form on this page. It validates your details locally without sending them or making a booking."],
 ["What should I bring on my first visit?","Bring comfortable workout clothes, clean training shoes, a water bottle and a small towel."],
] as const;
