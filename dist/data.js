/* Editorial summaries, not official operational records. Sources are linked for each entry. */
const SOURCES={
 history:['Ministry of Defence: official histories','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=177064'],
 kashmir:['National War Memorial: 1947–48 conflict','https://nationalwarmemorial.gov.in/murals/totem_details/1'],
 china:['National War Memorial: 1962 conflict','https://nationalwarmemorial.gov.in/murals/totem_details/2'],
 war65:['National War Memorial: 1965 war','https://nationalwarmemorial.gov.in/murals/totem_details/3'],
 war71:['National War Memorial: 1971 war','https://nationalwarmemorial.gov.in/murals/totem_details/4'],
 kargil:['National War Memorial: Kargil conflict','https://nationalwarmemorial.gov.in/war-depictions/details/8'],
 battles:['National War Memorial: war depictions','https://nationalwarmemorial.gov.in/war-depictions'],
 infantry:['Ministry of Defence: Infantry Day and operational history','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1971849&lang=2&reg=48'],
 pvc:['PIB: official list of 21 Param Vir Chakra awardees','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1892959&lang=2&reg=3'],
 dirgha:['PIB: Param Vir Dirgha and recipients','https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=2&NoteId=156609&lang=2&reg=3'],
 awards:['Ministry of Defence: Gallantry Awards Portal','https://www.gallantryawards.gov.in/'],
 awardLaunch:['PIB: Gallantry Awards Portal','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=169990'],
 ashoka:['Parliamentary reply: Ashoka Chakra guidelines and awardees','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1578091&lang=2&reg=3'],
 un:['PIB: India’s legacy in UN peacekeeping','https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2109587&lang=2&reg=48'],
 hadr:['Ministry of Defence: humanitarian assistance and disaster relief','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319&lang=1&reg=3'],
 hadr2:['PIB: responding to disasters at home and abroad','https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157371&lang=1&reg=3'],
 polo:['Ministry of Defence: Police Action Against Hyderabad','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=177064'],
 goa:['PIB: commemorating historic victories, including Goa','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1780639&lang=2&reg=48'],
 nathu:['PIB: Nathu La’s 1967 history','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2229533&lang=2&reg=48'],
 siachen:['PIB: 40 years of Operation Meghdoot','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2017834&lang=2&noshow=1&reg=48'],
 cactus:['Ministry of External Affairs: Operation Cactus historical context','https://www.mea.gov.in/Portal/IndiaArticleAll/636548962666860480_Responding_First_Leading_Power.pdf'],
 pawan:['PIB New India Samachar: Operation Pawan','https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2022/Sep/1st/English/files/basic-html/page11.html'],
 sadbhavana:['PIB: Operation Sadbhavana','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=33374'],
 awardsops:['MoD: publicly listed operational commendations, 2025','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2096201&lang=2&reg=48'],
 awardsops26:['MoD: operational commendations, 2026','https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=282739'],
 parakram:['PIB: service history including Operations Cactus, Pawan and Parakram','https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1487334&lang=2&reg=48'],
 current:['MoD: 2025 year-end review','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210154&lang=2&reg=48'],
 surya:['MoD: Operation Surya Hope','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=96637'],
 megh:['MoD: Operation Megh Rahat','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=109840'],
 maitri:['MoD: Nepal earthquake relief','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=122332'],
 flood:['PIB: Army flood relief in Kerala','https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1543294&lang=2&reg=48'],
 galwan:['Parliament: statement on eastern Ladakh','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1655521&lang=2&reg=48'],
 sindoor:['PIB: official overview of Operation Sindoor','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2129453&lang=2&reg=3'],
 maritime:['PIB: Army engineers and field hospital in Sri Lanka','https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157371&id=157371&lang=2&reg=48'],
 amistad:['PIB: medical professionals serving in Venezuela','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279696&lang=1&reg=3'],
 flood26:['PIB: Army flood relief in Gujarat and Dadra & Nagar Haveli','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289580&lang=2&reg=48'],
 memorial:['National War Memorial','https://nationalwarmemorial.gov.in/'],
 nsg:['PIB: recognition of Army personnel serving in the NSG','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1648250&lang=2&reg=48'],
 strike:['PIB: public historical overview of national defence','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288840&lang=2&reg=48'],
 gemini:['Shared research report (secondary starting point)',null],
};
const entries=[
 ['1947','1947–48','First India–Pakistan War','War','Jammu & Kashmir','India’s first major military engagement after Independence followed Jammu and Kashmir’s accession. The Army helped defend the region during the conflict, which ended with a ceasefire in early 1949.','The first Param Vir Chakra, awarded to Major Somnath Sharma, emerged from this chapter. It is a reminder of the personal cost of protecting a newly independent nation.','kashmir','history'],
 ['1948','1948','Operation Polo','Integration','Hyderabad','The Government of India undertook a military police action that brought the princely state of Hyderabad into the Indian Union.','This is a complex period of integration, also associated with civilian suffering. Remembrance requires attention to both the historical transition and its human consequences.','polo'],
 ['1950','1950–54','Korean War medical mission','Peacekeeping','Korean Peninsula','Indian Army medical personnel supported the United Nations effort in Korea. India subsequently helped supervise the repatriation of prisoners of war through its Custodian Force.','The mission illustrates service through medical care, impartial humanitarian work and international cooperation.','un','history'],
 ['1954','1954–70','International Control Commission','Peacekeeping','Indochina','India contributed personnel to international supervision of peace arrangements in Vietnam, Laos and Cambodia.','This early mission demonstrated the role of Indian service personnel in diplomacy and maintaining peace.','un'],
 ['1956','1950s onward','Northeast security operations','Security','Northeastern India','The Army and other security agencies have supported civil authorities across parts of the Northeast during long-running insurgencies.','These are varied, sensitive histories involving communities and political settlements; they should be studied in context rather than reduced to battlefield statistics.','infantry','current'],
 ['1960','1960–64','United Nations mission in the Congo','Peacekeeping','Congo','Indian troops served in ONUC, supporting the UN mission amid the Congo crisis. Captain Gurbachan Singh Salaria earned the Param Vir Chakra for his service.','Peacekeeping includes immense personal risk and service to people beyond national boundaries.','un','dirgha'],
 ['1961','1961','Operation Vijay — Goa','Integration','Goa, Daman and Diu','The Armed Forces participated in the end of Portuguese colonial rule in Goa, Daman and Diu. Goa became part of India in 1961.','This successful decolonization campaign belongs to India’s post-Independence history and must be distinguished from Operation Vijay in Kargil in 1999.','goa','history'],
 ['1962','1962','India–China border war','War','Ladakh and the eastern Himalayas','India and China fought a major border conflict in 1962. Indian soldiers endured extremely difficult conditions, and the conflict ended after China announced a ceasefire.','The Army’s courage under adversity is commemorated through the lives of Major Dhan Singh Thapa, Subedar Joginder Singh and Major Shaitan Singh.','china','dirgha'],
 ['1965','1965','Second India–Pakistan War','War','Western sector and Jammu & Kashmir','An interstate war followed growing tensions and border fighting. It ended in a ceasefire and was followed by the Tashkent Declaration in 1966.','Indian soldiers across the services were recognised for exceptional courage. The conflict helped shape later defence and diplomatic policy.','war65','history'],
 ['1967','1967','Nathu La and Cho La confrontations','Border','Sikkim','The Indian Army defended its positions amid border confrontations with China in Sikkim, then a protectorate of India.','The episode is remembered for resolve in protecting India’s frontier. It also highlights the importance of diplomacy in border management.','nathu'],
 ['1971','1971','Bangladesh Liberation War','War','Eastern and western fronts','The 1971 war followed a humanitarian and political crisis in East Pakistan. Indian military intervention helped bring about the emergence of independent Bangladesh.','Vijay Diwas on 16 December remembers the decisive outcome and the service of the Armed Forces. The history also belongs to the people and liberation movement of Bangladesh.','war71','history'],
 ['1975','1975','Sikkim joins the Indian Union','Integration','Sikkim','Sikkim became a state of India through a constitutional and political process in 1975. The wider security context involved the Army’s presence in the region.','This chapter is recorded as territorial and institutional history, not as a conventional war. The political circumstances are important to understanding it.','gemini'],
 ['1984','1984 onward','Operation Meghdoot','Border','Siachen region','Indian Army personnel have served in the high-altitude Siachen region since Operation Meghdoot began in 1984, with support from the Air Force.','Extreme cold, isolation and logistical challenges test resilience and teamwork. The history reminds us of the unseen demands placed on service members.','siachen'],
 ['1984','1984','Operation Blue Star','Security','Punjab','Indian Army units were deployed at the Golden Temple complex during a severe internal security crisis. The operation remains a painful and deeply contested chapter in Indian history.','The loss and trauma experienced by civilians, worshippers and service members require sensitivity. This archive does not celebrate violence or provide operational details.','infantry'],
 ['1987','1987–90','Operation Pawan / IPKF','Overseas','Sri Lanka','The Indian Peace Keeping Force was deployed under the 1987 India–Sri Lanka Accord and withdrew in 1990. Its mission became a difficult intervention in Sri Lanka’s civil conflict.','Major Ramaswamy Parameshwaran received the Param Vir Chakra. The broader episode underscores both the risks of intervention and the importance of peace.','pawan','dirgha'],
 ['1987','1987','Operation Rajiv','Border','Siachen region','The research report identifies this operation as a historical chapter within the Siachen conflict. Naib Subedar Bana Singh was awarded the Param Vir Chakra for bravery in this setting.','The official award roll honours his courage; operational detail is deliberately omitted.','dirgha','siachen'],
 ['1988','1988','Operation Cactus','Overseas','Maldives','India responded to a request from the Maldivian government for assistance during a coup attempt. The armed forces helped restore stability.','The intervention is remembered as an example of regional cooperation and a response to a neighbouring government’s request.','cactus'],
 ['1990','1990s onward','Operation Rakshak','Security','Jammu & Kashmir','The Indian Army has conducted internal security duties in Jammu and Kashmir under this publicly documented operation name.','The record spans decades and should be read with the broader political context, protection of civilians and the personal sacrifices of personnel in mind.','awardsops','infantry'],
 ['1991','1990s onward','Operation Rhino','Security','Assam','The public Army commendation rolls identify Operation Rhino among security deployments in the Northeast.','This entry is a high-level index to a complex security history. It does not describe tactics, personnel movements or active positions.','awardsops','awardsops26'],
 ['1993','1993–94','UN mission in Somalia','Peacekeeping','Somalia','Indian Army personnel served under the United Nations Operation in Somalia (UNOSOM II) in a challenging humanitarian environment.','Their role belongs to a larger legacy of India’s contribution to international peace and civilian protection.','un'],
 ['1993','1990s onward','Operation Orchid','Security','Nagaland and Northeast','The Army’s official award and commendation notices identify Operation Orchid in its internal security history.','Public citations are a starting point for remembrance, not a complete record of the communities or events involved.','awardsops','awardsops26'],
 ['1997','1990s onward','Operation Hifazat','Security','Northeastern India','This operation name appears in publicly released Indian Army commendation records associated with internal security service.','The archive records the name and broader context without describing ongoing security activity.','awardsops','awardsops26'],
 ['1998','1998 onward','Operation Sadbhavana','Service','Jammu & Kashmir and border communities','The Army launched community-oriented initiatives to support schools, health services, infrastructure and opportunities for young people.','Service is more than war. These projects highlight education, trust and cooperation with local communities.','sadbhavana','current'],
 ['1999','1999','Operation Vijay — Kargil','War','Kargil, Ladakh','Indian forces fought to restore positions on the Indian side of the Line of Control after infiltrations in the Kargil sector. The war concluded in July 1999.','Kargil Vijay Diwas on 26 July honours the service and sacrifices of those who defended the country. Four soldiers received the Param Vir Chakra for their courage.','kargil','dirgha'],
 ['2001','2001–02','Operation Parakram','Border','India–Pakistan border','The Armed Forces were mobilised during a period of acute diplomatic and security crisis. Operation Parakram became a significant episode in India’s post-Kargil defence history.','The historical lesson is the importance of preparedness, restraint and diplomacy during periods of heightened tension.','parakram','gemini'],
 ['2004','2004','Indian Ocean tsunami relief','Relief','India and neighbouring countries','The Army, Navy, Air Force and civilian authorities mounted large-scale humanitarian assistance following the devastating tsunami.','Disaster response reveals the military’s vital capacity to support civilians in emergencies. Related naval operations included Castor and regional relief missions.','hadr','hadr2'],
 ['2008','2008','Operation Kosi Prahar','Relief','Bihar','The research report records Army support to rescue and relief during the devastating Kosi floods.','This is a reminder of the importance of emergency assistance and resilience alongside civilian disaster-response organisations.','gemini'],
 ['2008','2008','Operation Black Tornado','Security','Mumbai','The National Security Guard led the response to the Mumbai terror attacks. Army personnel serving with the NSG were among those recognised for courage and sacrifice.','We honour those who protected others and remember the victims of the attack. Tactical details and perpetrator information are not reproduced.','nsg'],
 ['2013','2013','Operation Surya Hope','Relief','Uttarakhand','Indian Army teams supported rescue, medical aid and relief during the devastating floods; the Air Force also conducted Operation Rahat.','The joint response to stranded pilgrims and residents represents compassion, professionalism and teamwork in difficult circumstances.','surya','hadr2'],
 ['2014','2014','Operation Megh Rahat','Relief','Jammu & Kashmir','The Army and Air Force conducted emergency rescue and relief during severe flooding. Medical assistance and rehabilitation continued afterwards.','The operation demonstrated the importance of coordinated support for people affected by disasters.','megh','hadr'],
 ['2015','2015','Operation Maitri','Relief','Nepal','India responded to Nepal’s devastating earthquake with coordinated rescue, medical care and engineering assistance. The Army worked with other agencies and the Air Force.','The mission showed solidarity with a neighbouring country during an extraordinarily difficult time.','maitri','hadr'],
 ['2016','2016','Cross-border security response','Border','India–Pakistan frontier','India publicly acknowledged a military response across the Line of Control after a terrorist incident. This entry records the episode in historical context without operational particulars.','The focus is on the service and accountability of personnel, not tactics or glorification of violence.','strike'],
 ['2017','2017','Doklam standoff','Border','India–Bhutan–China border region','India and China faced a prolonged border standoff near Doklam which ended following diplomatic engagement.','The episode illustrates how diplomacy and military restraint can contribute to preventing escalation.','gemini'],
 ['2018','2018','Kerala flood rescue','Relief','Kerala','Army teams joined the civil administration and other organisations in rescue and relief after catastrophic monsoon flooding.','Every person helped is part of the story of service. This was a multi-agency response, not the Army’s work alone.','flood','hadr2'],
 ['2020','2020 onward','Operation Snow Leopard and Galwan','Border','Eastern Ladakh','The 2020 eastern Ladakh border crisis included the Galwan Valley confrontation. Indian soldiers were commemorated for their service and sacrifice.','Colonel Santosh Babu’s name is remembered with the others who lost their lives. Diplomatic and military discussions have been central to de-escalation efforts.','galwan','awardsops'],
 ['2023','2023','Operation Dost','Relief','Türkiye and Syria','India sent humanitarian assistance following major earthquakes. The Army established a field hospital to care for affected people in Türkiye.','Healthcare and compassion cross borders. The work of doctors, nurses and support personnel is part of the Army’s legacy.','hadr','hadr2'],
 ['2023','2023','Silkyara tunnel rescue','Relief','Uttarakhand','Army engineers and specialists supported the multi-agency rescue effort after workers were trapped in the Silkyara tunnel.','The eventual rescue showed patience, cooperation and engineering expertise in the service of human life.','hadr'],
 ['2023','2023','Sikkim flood relief','Relief','Sikkim','Indian Army teams supported efforts following the Teesta valley disaster, helping affected residents and restoring essential connections.','The relief effort demonstrates the continuing need for disaster preparedness in mountain communities.','gemini'],
 ['2025','2025','Operation Brahma','Relief','Myanmar','India delivered emergency aid after a major earthquake. The Indian Army set up a field hospital and worked alongside other Indian organisations.','The provision of humanitarian healthcare and support is an enduring expression of solidarity.','hadr','hadr2'],
 ['2025','2025','Operation Sindoor','Border','India–Pakistan region','India announced a coordinated tri-service counter-terrorism response. The subsequent period was marked by heightened tensions and later cessation of hostilities.','This entry honours service and sacrifice and records public historical context only. It does not reproduce targets, timings, equipment or operational tactics.','sindoor'],
 ['2025','2025','Operation Sagar Bandhu','Relief','Sri Lanka','After Cyclone Ditwah, India provided humanitarian assistance. Army engineers and medical teams worked alongside other services to support recovery.','The story is one of friendship, practical assistance and rebuilding after disaster.','maritime'],
 ['2026','2026','Operation Amistad','Relief','Venezuela','Indian medical personnel provided humanitarian support in Venezuela. The mission was acknowledged publicly by the Prime Minister and discussed in a disaster-relief forum.','This joint humanitarian effort underscores the role of medical service in international cooperation.','amistad'],
 ['2026','2026','Flood rescue and civil assistance','Relief','Gujarat and Dadra & Nagar Haveli','Army teams assisted civil authorities after intense rainfall caused flooding, helping people reach safety.','Humanitarian response is an essential and less visible part of service to the nation.','flood26']
];
const heroes=[
 ['Somnath Sharma','Major','Kumaon Regiment','1947','Jammu & Kashmir','The first recipient of the Param Vir Chakra, remembered for leadership and sacrifice during India’s first post-Independence conflict.'],
 ['Jadunath Singh','Naik','Rajput Regiment','1948','Jammu & Kashmir','Honoured for outstanding courage in the defence of Jammu and Kashmir.'],
 ['Rama Raghoba Rane','Second Lieutenant','Corps of Engineers (Bombay Sappers)','1948','Jammu & Kashmir','Remembered for exceptional service and determination as an Army engineer during the 1947–48 war.'],
 ['Piru Singh','Company Havildar Major','Rajputana Rifles','1948','Jammu & Kashmir','His Param Vir Chakra commemorates exceptional resolve and sacrifice during the 1947–48 war.'],
 ['Karam Singh','Lance Naik','Sikh Regiment','1948','Jammu & Kashmir','Honoured for courageous service in the first India–Pakistan war.'],
 ['Gurbachan Singh Salaria','Captain','Gorkha Rifles','1961','UN mission in Congo','Remembered for outstanding courage while serving as a United Nations peacekeeper.'],
 ['Dhan Singh Thapa','Major','Gorkha Rifles','1962','India–China war','Honoured for leadership and steadfastness in the severe conditions of the 1962 border war.'],
 ['Joginder Singh','Subedar','Sikh Regiment','1962','India–China war','Remembered for courage and sacrifice in the eastern Himalayan theatre of the 1962 war.'],
 ['Shaitan Singh','Major','Kumaon Regiment','1962','India–China war','The nationally remembered hero of Rezang La, honoured for leadership and sacrifice.'],
 ['Abdul Hamid','Company Quartermaster Havildar','The Grenadiers','1965','India–Pakistan war','A symbol of courage in the 1965 war and a recipient of the nation’s highest wartime gallantry honour.'],
 ['Ardeshir Burzorji Tarapore','Lieutenant Colonel','Poona Horse','1965','India–Pakistan war','Remembered for exemplary leadership and commitment to his soldiers during the 1965 war.'],
 ['Albert Ekka','Lance Naik','Brigade of the Guards','1971','Bangladesh Liberation War','Honoured for courage and sacrifice during the 1971 conflict.'],
 ['Nirmal Jit Singh Sekhon','Flying Officer','Indian Air Force','1971','Bangladesh Liberation War','The Indian Air Force’s Param Vir Chakra recipient, included here to honour the shared legacy of the Armed Forces.'],
 ['Arun Khetarpal','Second Lieutenant','Poona Horse','1971','Bangladesh Liberation War','A young officer honoured for extraordinary courage and devotion to duty in the 1971 war.'],
 ['Hoshiar Singh','Major','The Grenadiers','1971','Bangladesh Liberation War','Remembered for inspiring leadership and steadfastness during the 1971 war.'],
 ['Bana Singh','Naib Subedar','Jammu & Kashmir Light Infantry','1987','Siachen','Honoured for courage and leadership under the harsh conditions of the Siachen conflict.'],
 ['Ramaswamy Parameshwaran','Major','Mahar Regiment','1987','Sri Lanka','Remembered for commitment to his fellow soldiers during the Indian Peace Keeping Force mission.'],
 ['Manoj Kumar Pandey','Lieutenant','Gorkha Rifles','1999','Kargil','Honoured for leadership and sacrifice during the Kargil war.'],
 ['Yogendra Singh Yadav','Grenadier','The Grenadiers','1999','Kargil','A Kargil veteran recognised for courage and resilience.'],
 ['Sanjay Kumar','Rifleman','Jammu & Kashmir Rifles','1999','Kargil','A Kargil veteran remembered for exceptional courage during Operation Vijay.'],
 ['Vikram Batra','Captain','Jammu & Kashmir Rifles','1999','Kargil','A young leader whose courage and sacrifice have continued to inspire generations.']
];
const otherHeroes=[
 ['Major Sandeep Unnikrishnan','Ashoka Chakra','2009','Service with the National Security Guard','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=46980'],
 ['Major Laishram Jyotin Singh','Ashoka Chakra','2010','Army Medical Corps','https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=64772'],
 ['Major Mukund Varadarajan','Ashoka Chakra','2014','Rajput Regiment / Rashtriya Rifles','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=108722'],
 ['Naik Neeraj Kumar Singh','Ashoka Chakra','2015','Rajputana Rifles / Rashtriya Rifles','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=114924'],
 ['Havildar Hangpan Dada','Ashoka Chakra','2016','Assam Regiment / Rashtriya Rifles','https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=148905'],
 ['Lance Naik Nazir Ahmad Wani','Ashoka Chakra','2019','Jammu & Kashmir Light Infantry / Rashtriya Rifles','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1578091&lang=2&reg=3'],
 ['Major Mohit Sharma','Ashoka Chakra','2010','Indian Army','https://www.pib.gov.in/PressReleasePage.aspx?PRID=1745813&lang=2&reg=48']
];
const awards=[
 ['PVC','Param Vir Chakra','Wartime','The highest Indian award for extraordinary gallantry in the face of an enemy.'],
 ['AC','Ashoka Chakra','Peacetime','The highest gallantry honour for exceptional courage outside direct war with an enemy.'],
 ['MVC','Maha Vir Chakra','Wartime','Recognises exceptional acts of gallantry during military hostilities.'],
 ['KC','Kirti Chakra','Peacetime','Recognises conspicuous courage outside the wartime context.'],
 ['VrC','Vir Chakra','Wartime','Honours acts of bravery in the face of the enemy.'],
 ['SC','Shaurya Chakra','Peacetime','Recognises bravery outside wartime hostilities.'],
 ['SM','Sena Medal (Gallantry)','Army','An Army honour recognising acts of gallantry.'],
 ['MiD','Mention-in-Despatches','Service','Formal recognition for meritorious operational service.']
];
Object.assign(SOURCES,{
 sikkim:['Government of Sikkim: constitutional statehood','https://www.sikkim.gov.in/departments/sikkim-legislative-assembly'],
 kosi:['MoD: Bihar flood rescue, 2008','https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=42189'],
 doklam:['MEA annual report 2017–18, Doklam disengagement','https://www.mea.gov.in/Images/amb1/MEA-AR-2017-18-03-02-2018.pdf'],
 himrahat:['MoD: Sikkim and other relief operations','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319&lang=2&reg=48'],
 sierra:['United Nations: UNAMSIL contributors','https://peacekeeping.un.org/sites/default/files/past/unamsil/facts.html'],
 uncurrent:['United Nations: where peacekeepers serve','https://peacekeeping.un.org/en/where-we-operate'],
 national26:['PIB: Army and humanitarian response in 2025','https://www.pib.gov.in/Pressreleasepage.Aspx?Lang=2&PRID=2210154&Reg=3'],
});
const replaceRef=(title,refs)=>{const e=entries.find(x=>x[2]===title);e.splice(7,99,...refs)};
replaceRef('Sikkim joins the Indian Union',['sikkim','gemini']);
replaceRef('Operation Kosi Prahar',['kosi','gemini']);
replaceRef('Doklam standoff',['doklam']);
replaceRef('Sikkim flood relief',['himrahat']);
entries.find(x=>x[2]==='Sikkim flood relief')[2]='Operation Himrahat — Sikkim flood relief';
entries.push(
 ['2000','2000','UN mission in Sierra Leone','Peacekeeping','Sierra Leone','India contributed to the UNAMSIL peacekeeping mission and Indian personnel served in its leadership. The shared research identifies Operation Khukri within this history.','The UN mission focused on restoring peace and protecting civilians following years of conflict.','sierra','gemini'],
 ['2004','2000s onward','UN missions in the Democratic Republic of Congo','Peacekeeping','Democratic Republic of Congo','Indian Army personnel have supported successive United Nations missions in the DRC, working as part of multinational peacekeeping efforts.','The mission is part of India’s longstanding contribution to protecting civilians and supporting stability.','un','uncurrent'],
 ['2011','2011 onward','UN mission in South Sudan','Peacekeeping','South Sudan','Indian personnel have served in UNMISS, alongside peacekeepers from many countries. The mission works to protect civilians and support conditions for peace.','The work of peacekeepers is rarely easy; it demonstrates commitment to humanity beyond national boundaries.','un','uncurrent'],
 ['2024','2024','Nationwide flood and landslide relief','Relief','Multiple Indian states','The Indian Army supported state administrations during severe floods and landslides, working with civilian responders and other services.','Emergency rescue, care and restoration of connections are essential forms of national service.','hadr'],
 ['2025','2025','Disaster relief across India','Relief','Uttarakhand, Northeast and other states','Army personnel provided disaster assistance in several regions, including communities affected by flooding and cloudbursts.','These joint rescue and rebuilding efforts honour the responsibility to support people in crisis.','national26'],
 ['2026','2026','Public service and peacekeeping recognition','Service','India and international missions','Official award announcements and the Army’s public records continue to recognise courage, rescue work and devotion to duty.','Remembering service is an ongoing responsibility that extends beyond any single conflict or generation.','awardsops26','uncurrent']
);
entries.sort((a,b)=>Number(a[0])-Number(b[0]));
const researchIndex=[
 ['Early wars & borders','Operation Bison','Operation Easy','Operation Onkar','Operation Leghorn','Operation Kabaddi','Operation Ablaze','Operation Bakshi','Operation Riddle','Operation Nepal','Operation Cactus Lily','Operation Brasstacks','Operation Checkerboard / Falcon'],
 ['Internal security','Operation Bluebird','Operation Bajrang','Operation Woodrose','Operation Shivalik','Operation Steeplechase','Operation Golden Bird','Operation All Clear','Operation Summer Storm','Operation Sunrise','Operation Sarp Vinash','Operation Calm Down','Operation All Out','Operation Randori Behak','Operation Shiv Shakti'],
 ['Overseas & joint missions','Operation Viraat','Operation Trishul','Operation Checkmate','Operation Khukri','Operation Safed Sagar (Indian Air Force support)','Operation Talwar (Indian Navy support)'],
 ['Humanitarian & evacuation','Operation Sea Wave','Operation Madad','Operation Rainbow','Operation Castor','Operation Devi Shakti','Operation Ganga','Operation Kaveri','Operation Indravati','Operation Sindhu','Operation Sahayata']
];
Object.assign(SOURCES,{
 battles71:['National War Memorial: 1971 battle depictions','https://nationalwarmemorial.gov.in/war-depictions/details/5'],
 asal:['National War Memorial: Asal Uttar','https://nationalwarmemorial.gov.in/war-depictions/details/7'],
 phillora:['National War Memorial: Phillora','https://nationalwarmemorial.gov.in/war-depictions/details/6'],
 kargil26:['PIB: public history of the Kargil War','https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159313&lang=1&reg=3'],
});
entries.push(
 ['1947','1947','Battle of Badgam','Battle','Jammu & Kashmir','The action at Badgam is remembered as an important chapter of the first India–Pakistan war. Major Somnath Sharma was honoured with the first Param Vir Chakra.','His leadership and devotion to duty are part of the enduring memory of the conflict.','dirgha'],
 ['1948','1948','Battle of Zoji La','Battle','Jammu & Kashmir','This engagement formed part of the 1947–48 conflict and is commemorated in the National War Memorial’s public historical depictions.','It represents the difficult conditions endured by soldiers during the first years of independent India.','battles'],
 ['1962','1962','Battle of Rezang La','Battle','Ladakh','The battle is a defining chapter in public remembrance of the 1962 border war. Major Shaitan Singh received the Param Vir Chakra for his courage.','The men of the Kumaon Regiment are remembered for their devotion to duty despite terrible adversity.','china','dirgha'],
 ['1965','1965','Battle of Asal Uttar','Battle','Punjab','The engagement near Khem Karan is recorded by the National War Memorial among the defining battles of the 1965 war.','The courage of Abdul Hamid, a Param Vir Chakra recipient, is closely associated with this chapter.','asal','dirgha'],
 ['1965','1965','Battle of Phillora','Battle','Sialkot sector','The engagement took place during the India–Pakistan war of 1965 and is depicted in the official National War Memorial archive.','It commemorates the commitment of the soldiers and the leadership of those who served in difficult circumstances.','phillora'],
 ['1971','1971','Battle of Chhamb','Battle','Western front','This was a significant engagement in the western theatre of the 1971 war.','The official war depictions commemorate the contribution of Army and Air Force personnel in this conflict.','battles71'],
 ['1971','1971','Battle of Basantar','Battle','Shakargarh region','The Battle of Basantar was a major engagement in the western sector of the 1971 war. It is associated with the gallantry of Arun Khetarpal and Hoshiar Singh.','We remember the courage and sacrifice of those who served through the conflict.','battles71','dirgha'],
 ['1971','1971','Battle of Longewala','Battle','Rajasthan','The Longewala engagement is remembered as part of the 1971 war and as an example of Army–Air Force cooperation.','Today the battle is commemorated at the National War Memorial and in accounts of the nation’s defence history.','battles71'],
 ['1971','1971','Battle of Hilli','Battle','Former East Pakistan','The Hilli engagement took place during the Bangladesh Liberation War and appears in the National War Memorial’s public history.','The larger history includes the emergence of Bangladesh and the sacrifices of all communities affected by the conflict.','battles71'],
 ['1971','1971','Tangail and Meghna operations','Battle','Former East Pakistan','Both are recorded among the military engagements associated with the 1971 Bangladesh Liberation War.','They are commemorated in the National War Memorial’s public exhibits as chapters of inter-service cooperation and dedication to duty.','battles71'],
 ['1999','1999','Tololing and Tiger Hill','Battle','Kargil and Dras','These are among the best-known named engagements of the Kargil conflict. The Army’s service in the difficult terrain is commemorated on Kargil Vijay Diwas.','We remember the bravery and personal cost of those who served, and the importance of peace.','kargil26','kargil']
);
entries.sort((a,b)=>Number(a[0])-Number(b[0]));
// Names indexed from the provided secondary research. The official citation roll
// is authoritative; this appendix intentionally does not assert dates or award totals.
const researchAwardNames=['Bachittar Singh','Narbahadur Thapa','Sundar Singh','Jagannath Raoji Chitnis','Joginder Singh','Pollur Mutthuswamy Raman','Eric James Tucker','Khadka Bahadur Limbu','Man Bahadur Rai','Jas Ram Singh','Ummed Singh Mahra','Gurnam Singh','Cyrus Addie Pithawalla','Bhukant Mishra','Nirbhay Singh Sisodiya','Ram Prakash Roperia','Bhawani Datt Joshi','Jasbir Singh Raina','Chhering Mutup','Sandeep Sankhla','Rakesh Singh Malhan','Neelakantan Jayachandran Nair','Harsh Uday Singh Gaur','Rajiv Kumar Joon','Sujjan Singh Yadav','Arun Singh Jasrotia','Puneet Nath Datt','Shanti Swaroop Rana','Sudhir Kumar Walia','Surinder Singh','Rambeer Singh Tomar','Suresh Chand Yadav','Sanjog Chhetri','Triveni Singh','Chuni Lal','Harshan Radhakrishnan Nair','Vasanth Venugopal','Dinesh Raghu Raman','Jojan Thomas','Bahadur Singh Bohra','Gajender Singh Bisht','D. Sreeram Kumar','Rajesh Kumar','Navdeep Singh','Mohan Nath Goswami'];
