// made by tales.mjs from tales/*.txt: do not edit
export const TALES = [
 {
  "id": "sv_1",
  "name": "With Thanks",
  "giver": "pip",
  "req": [
   "lanterns",
   "nl_stranger"
  ],
  "lv": 4,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "collect",
    "what": "sv_1_0",
    "n": 3,
    "label": "Thank-you cards found"
   }
  ],
  "nodes": [
   {
    "what": "sv_1_0",
    "kind": "paper",
    "act": "Take",
    "x": 48,
    "z": -10,
    "r": 18,
    "n": 3,
    "once": true
   }
  ],
  "asks": [
   [
    "Maybe they are just very polite.",
    "That's what worries me. I can handle rude. I grew up with rude."
   ],
   [
    "Was it you, Pip?",
    "Me? I spell \"lantern\" with two Ns and hope for the best. Look at that handwriting. That person owns a ruler."
   ]
  ],
  "area": {
   "x": 48,
   "z": -10,
   "r": 25.2
  },
  "offer": "Twelve of my lanterns have gone dark, and not one of them is broken. The wick is fine and the glass has been wiped clean. Somebody even left a card under one, in lovely handwriting. It says, \"With thanks. You have done enough.\" Mister Vesper by the lake has owned up to putting out eight, so somebody else did the other four. Would you look around the Glowcap Wood for more cards?",
  "prog": "Look under the dead lanterns in the Glowcap Wood. Good paper, tidy corners.",
  "done": "You found three more, and each one is different! This one says, \"With thanks. Rest now.\" And this one says, \"With thanks. They should have asked you twice.\" Asked who twice? There's nobody here but a lamp post! It sounds as if he's talking to the lantern, Warden. I don't like it, however nice the ink is."
 },
 {
  "id": "sv_2",
  "name": "Pip Investigates",
  "giver": "pip",
  "req": [
   "sv_1"
  ],
  "lv": 4,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "Grey gloves? Yes, I sold him a pair last week. He was tall, he had a soft voice, and he paid full price without haggling. I nearly called the guard. Then he asked how old my lantern was. I said it was three hundred years old, and he said, \"Yes. I know.\" After that he wished my anvil a pleasant evening."
   },
   {
    "t": "talk",
    "who": "ysolde",
    "n": 1,
    "label": "Speak with Ysolde Fenwright",
    "say": "I did see a stranger. I tracked him from the lake to the wood and never once heard him step on a twig. When I came round the last tree he was sitting on a log, holding out half of his sandwich to me. It was cheese and onion. He said I looked tired. I've never been so insulted, or so well fed."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "What did you confess to last time?",
    "Eating a pie that turned out not to be missing."
   ]
  ],
  "offer": "I'm a detective now, and I've made a badge. It's a bottle cap, but it's a very serious bottle cap. Somebody must have seen the person who left those cards. Could you ask Tobbin at the smithy and Ysolde at her camp whether they've met a stranger? I can't ask them myself. I get nervous and confess to things.",
  "prog": "Ask Tobbin at the smithy and Ysolde at her camp about strangers.",
  "done": "So he's tall, he wears grey gloves, and he shares his sandwiches. That isn't Mister Vesper! Mister Vesper says sorry to the lamps, and this man says thank you to them. There are two people putting out our lanterns, Warden, and both of them are polite. How am I supposed to be angry at that?",
  "area": {
   "near": "tobbin",
   "r": 14
  }
 },
 {
  "id": "sv_3",
  "name": "The Post That Remembered",
  "giver": "pip",
  "to": "maren",
  "req": [
   "sv_2"
  ],
  "lv": 4,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "kill",
    "m": "grubber",
    "n": 5,
    "label": "Moss Grubbers chased off the post"
   },
   {
    "t": "use",
    "what": "sv_3_1",
    "n": 1,
    "label": "The coldest lantern studied"
   }
  ],
  "nodes": [
   {
    "what": "sv_3_1",
    "kind": "coldlamp",
    "act": "Look at",
    "x": 48,
    "z": -10,
    "r": 18,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 48,
   "z": -10,
   "r": 25.2
  },
  "offer": "Something strange happened last night. The lantern on the wood road went out while I was standing under it, and at that moment I remembered a song. It was a skipping song, and a girl was singing it. But I never had a sister, Warden, and I never knew any girl who sang that. So whose memory is it? Grubbers have crawled all over that post since. Clear them off, look closely at the lantern, and tell Maren what you find. I'm a bit too scared to.",
  "prog": "Clear the grubbers in the Glowcap Wood and look closely at the coldest lantern there.",
  "done": "There are letters scratched on the inside of the glass? And they're almost worn away? Sit down, Warden. No, on second thought, let me sit down. I'm older, and it's my chair. I've polished that lantern every spring for forty years, and I never saw any letters."
 },
 {
  "id": "sv_4",
  "name": "Things We Do Not Ask",
  "giver": "maren",
  "req": [
   "sv_3"
  ],
  "lv": 5,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "collect",
    "what": "sv_4_0",
    "n": 4,
    "label": "Pages of the lampwrights' ledger found"
   },
   {
    "t": "talk",
    "who": "ysolde",
    "n": 1,
    "label": "Speak with Ysolde Fenwright",
    "say": "Did Maren send you? Then she's finally worried enough to be useful. My grandfather used to say, \"Count your children before you light the lamp, and count them again after.\" I thought it was a joke. He never laughed when he said it, though, and he always counted us twice."
   }
  ],
  "nodes": [
   {
    "what": "sv_4_0",
    "kind": "paper",
    "act": "Take",
    "x": 0,
    "z": -72,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "Don't they burn oil?",
    "I've been Keeper for forty years, and I've never once bought any oil. I only noticed that last Tuesday. It's remarkable what a person can manage not to notice."
   ]
  ],
  "area": {
   "x": 0,
   "z": -72,
   "r": 15.4
  },
  "offer": "When I became Keeper, the old Keeper gave me a key, a hat and one rule: never ask what the lanterns burn. I was twenty, so I took the hat and did as I was told. But now a lantern has letters scratched inside it, and I want to know why. The lampwrights who built the lanterns kept a ledger at the Old Watchtower. Bring me what is left of it. Then ask Ysolde what her grandfather used to say about lamps.",
  "prog": "Search the ground around the Old Watchtower for ledger pages, then speak with Ysolde.",
  "done": "This page says, \"First of our own making, Hollowmere. Given freely by\", and then there's a hole burned through the paper where the name should be. The second lantern has a hole, too, and so does the third. It goes on for three hundred lanterns, Warden. Somebody gave something for every one of them, and even the paper has forgotten who they were."
 },
 {
  "id": "sv_5",
  "name": "The Girl in the Painting",
  "giver": "maren",
  "to": "pip",
  "req": [
   "sv_4"
  ],
  "lv": 6,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "That painting shows the founders of Hollowmere. There are nine of them. I'll count them for you. One, two, three... ten? There's a young woman at the end with a lamp in her hands. Warden, I dust this painting every Sunday, and I never saw her. She must have been there all along. I need to go and sit on my anvil."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The lantern that went out in the wood has a number inside its glass, and the number is one. It's the first lantern the lampwrights ever made. Tobbin has an old painting from that same year, with all the founders of Hollowmere in it. Go and ask Tobbin how many people are in the picture, but don't say why. Then tell Pip whatever you learn. He has earned it, bottle cap and all.",
  "prog": "Ask Tobbin about the painting of the founders, then tell Pip.",
  "done": "There are ten, and the tenth one is holding a lamp? Warden, I know her. I mean, I've never met her, but I know that she hums when she can't find her shoes. The skipping song was hers! She's been dead for three hundred years, and I have her song stuck in my head.",
  "area": {
   "near": "tobbin",
   "r": 14
  }
 },
 {
  "id": "sv_6",
  "name": "A Stakeout, With Snacks",
  "giver": "pip",
  "req": [
   "sv_5"
  ],
  "lv": 7,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "kill",
    "m": "spinner",
    "n": 6,
    "label": "Silkthorn Spinners cleared from the watch post"
   },
   {
    "t": "use",
    "what": "sv_6_1",
    "n": 2,
    "label": "Bait lanterns lit"
   }
  ],
  "nodes": [
   {
    "what": "sv_6_1",
    "kind": "post",
    "act": "Light",
    "x": 0,
    "z": -72,
    "r": 11,
    "n": 2,
    "once": true
   }
  ],
  "asks": [
   [
    "What if he runs?",
    "He says thank you to lamps, Warden. I don't think he's a runner."
   ]
  ],
  "area": {
   "x": 0,
   "z": -72,
   "r": 15.4
  },
  "offer": "I want to catch the man in the grey gloves, and I have a plan. We light two big lanterns by the watchtower and hide. When he comes to put them out, we jump out of a bush and ask him very firmly what he thinks he's doing. I've packed cheese. First, though, please clear the spiders out of the Silkthorn Copse. I can't hide in a bush that already has something in it.",
  "prog": "Clear the spinners from the Silkthorn Copse and light two lanterns by the watchtower.",
  "done": "I waited all night, and I never saw him. But when I woke up there was a blanket around me, the cheese was gone, and there was a card. It says, \"With thanks for the cheese. You kept a good watch. Your grandmother did too.\" I never told anybody about my grandmother, Warden. How old is this man?"
 },
 {
  "id": "sv_7",
  "name": "One Name",
  "giver": "pip",
  "to": "maren",
  "req": [
   "sv_6"
  ],
  "lv": 8,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "collect",
    "what": "sv_7_0",
    "n": 1,
    "label": "The stranger's long letter found"
   }
  ],
  "nodes": [
   {
    "what": "sv_7_0",
    "kind": "paper",
    "act": "Find",
    "x": 70,
    "z": -72,
    "r": 8,
    "n": 1,
    "once": true,
    "dx": 20,
    "dz": 24
   }
  ],
  "asks": [],
  "area": {
   "x": 70,
   "z": -72,
   "r": 11.2
  },
  "offer": "There's a map drawn on the back of the cheese card, and it leads to Bramble Hollow. I think he's left something there for us. I'd go myself, but I tried being brave last night and I'm all out until Thursday. Would you go and find it? Please take it straight to Maren. If I have it, I'll only read it on the way and cry.",
  "prog": "Search Bramble Hollow for whatever the stranger left there.",
  "done": "It's a letter to me. \"Keeper, a lantern does not burn oil. It burns a name. Somebody gives theirs, and from that night nobody alive remembers them, not their mother and not their husband. The girl in your first lantern has held that light for three hundred years, and I am taking her home. I am sorry about Rootjaw. I did not know that her light was what kept him asleep. Her name is Lark.\" Warden, I've been so proud of those lanterns."
 },
 {
  "id": "sv_8",
  "name": "Lark",
  "giver": "maren",
  "req": [
   "sv_7"
  ],
  "lv": 8,
  "tale": "The Thank-You Cards",
  "obj": [
   {
    "t": "use",
    "what": "sv_8_0",
    "n": 1,
    "label": "A stone for Lark set up"
   },
   {
    "t": "talk",
    "who": "pip",
    "n": 1,
    "label": "Speak with Pip Wickhollow",
    "say": "I put the sign on the post myself. It says, \"Lark, who held the first light.\" I spelled it three times to be sure. Then I hummed her song, and I know that lamps don't hum, Warden. I do know that. But somebody joined in on the second verse."
   }
  ],
  "nodes": [
   {
    "what": "sv_8_0",
    "kind": "stones",
    "act": "Set",
    "x": 0,
    "z": 0,
    "r": 5,
    "n": 1,
    "once": true,
    "near": "maren",
    "dx": 4,
    "dz": 3
   }
  ],
  "asks": [
   [
    "What if he won't stop?",
    "Then you'll have to give him something better than being right."
   ]
  ],
  "area": {
   "x": 0,
   "z": 0,
   "r": 28,
   "near": "maren"
  },
  "offer": "I won't have that girl be a number inside a lamp. Set a stone beside the lantern here in the village, and we'll carve Lark's name on it. Nobody has written it down in three hundred years. Then go and see Pip, who's making a sign for the post in the wood. After that, somebody has to find the man in the grey gloves. He isn't wicked. But if he puts out every light in the land, worse things than Rootjaw will wake up.",
  "prog": "Set the stone near Maren in Hollowmere, then speak with Pip.",
  "done": "It looks well there. Three hundred lanterns means three hundred people who said yes, and not one of us ever thanked them until a stranger did it on nice paper. Take this, Warden. Pip wants you to have it. The next dark lantern is on the road south, so I expect that's where he went. When you find him, be kind.",
  "item": {
   "n": "Pip's Serious Badge",
   "k": "c",
   "r": 3,
   "l": 8,
   "cr": 8,
   "rg": 5
  }
 },
 {
  "id": "gw_1",
  "name": "Room Four",
  "giver": "hedda",
  "req": [
   "ninefold"
  ],
  "lv": 9,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "collect",
    "what": "gw_1_0",
    "n": 1,
    "label": "A card found by the inn wall"
   },
   {
    "t": "talk",
    "who": "corwin",
    "n": 1,
    "label": "Speak with Corwin Hale",
    "say": "A man in grey gloves? He helped me with a lambing, in the middle of the night, in the rain. He held the lantern steady for four hours and never said a word, except to the ewe. He told her she was doing marvellously. Then he walked off toward the old stones. I was married for thirty years, and I never got a \"marvellously\"."
   }
  ],
  "nodes": [
   {
    "what": "gw_1_0",
    "kind": "paper",
    "act": "Take",
    "x": -16.86,
    "z": 103.14,
    "r": 3.673,
    "n": 1,
    "once": true
   }
  ],
  "asks": [
   [
    "Folded sheets aren't a crime.",
    "They aren't natural either. He did the corners."
   ]
  ],
  "area": {
   "x": -16.86,
   "z": 103.14,
   "r": 5.142
  },
  "offer": "The lantern outside my inn has gone dark, and I think a guest did it. He was a tall, quiet man in room four. He paid for a week and left after one night, and he folded his own sheets. Nobody folds their own sheets! I've run this inn for thirty years, and it made my hair stand up. Have a look by the wall under the lantern, and ask Corwin whether he saw which way the man went.",
  "prog": "Look for something by the dark lantern at Wayrest, then ask Corwin.",
  "done": "It's a card. \"With thanks. The stew was better in your grandmother's day, but not by much.\" My grandmother has been dead for forty years, Warden, and that man wasn't a day over thirty. So how does he know what her stew was like? And what does he mean, not by much?"
 },
 {
  "id": "gw_2",
  "name": "The Guest Book",
  "giver": "hedda",
  "req": [
   "gw_1"
  ],
  "lv": 9,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "kill",
    "m": "moth",
    "n": 6,
    "label": "Duskwing Moths driven from the cellar road"
   },
   {
    "t": "collect",
    "what": "gw_2_1",
    "n": 2,
    "label": "Old guest books found"
   }
  ],
  "nodes": [
   {
    "what": "gw_2_1",
    "kind": "paper",
    "act": "Find",
    "x": -4.03,
    "z": 91.97,
    "r": 3.687,
    "n": 2,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -4.03,
   "z": 91.97,
   "r": 5.162
  },
  "offer": "I want to know how that man could have eaten my grandmother's stew. Every guest here signs the book, and we've kept all of them. If he stayed here in her day, his name will be in there. But I sent the old books south to be rebound, and the cart was wrecked on the road. Would you go and find them? Look out for the moths. They like paper even more than I do.",
  "prog": "The old guest books are on the road north of Wayrest. Mind the moths.",
  "done": "Here he is, sixty years ago. \"Alder Quenn, lampwright's apprentice. Room four.\" And next to it my grandmother wrote, \"Sad eyes. Folds sheets. Do not ask him about his wife.\" But look at this book. It's a hundred and twenty years old, and that's the same signature. He's always in room four, Warden, and he's never any older."
 },
 {
  "id": "gw_3",
  "name": "What Grandmother Said",
  "giver": "hedda",
  "to": "corwin",
  "req": [
   "gw_2"
  ],
  "lv": 10,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "use",
    "what": "gw_3_0",
    "n": 4,
    "label": "Marks on the Ninefold Stones traced"
   }
  ],
  "nodes": [
   {
    "what": "gw_3_0",
    "kind": "rune",
    "act": "Touch",
    "x": 44,
    "z": 152.29,
    "r": 3.265,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "Why didn't she tell you?",
    "She left me a card that said, \"Pastry: you know what you did.\" I was seven. She was not an easy woman to ask."
   ]
  ],
  "area": {
   "x": 44,
   "z": 152.29,
   "r": 4.571
  },
  "offer": "My grandmother taught me to say \"Light, stay\" when I walk past the Ninefold Stones. I found the same words in her old book, but there she wrote, \"Light, stay, and the rest of it.\" There's more to it, and she never told me! I think the rest may be carved on the stones. Would you trace the marks for me? Then show them to Corwin. His wife knew all the old songs.",
  "prog": "Trace the marks on the Ninefold Stones, then bring them to Corwin.",
  "done": "There are two lines here. The top one says, \"Light, stay.\" Somebody smashed the second line with a hammer, a long time ago, and only the first word is left. The word is \"Name\". Give me a moment, Warden. My Ada used to sing something that began like that."
 },
 {
  "id": "gw_4",
  "name": "Ada's Verse",
  "giver": "corwin",
  "req": [
   "gw_3"
  ],
  "lv": 10,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "collect",
    "what": "gw_4_0",
    "n": 5,
    "label": "Tufts of the lambing blanket gathered"
   },
   {
    "t": "talk",
    "who": "hedda",
    "n": 1,
    "label": "Speak with Hedda Brightwater",
    "say": "Ada's song? She used to sing it at the washing. Everybody in Wayrest can hum it, and nobody can remember the middle. \"Light, stay, and Name, stay...\" and then we'd all go la la la and look at each other. I thought we were just bad at songs. Now I think somebody wanted us to forget that part."
   }
  ],
  "nodes": [
   {
    "what": "gw_4_0",
    "kind": "wool",
    "act": "Gather",
    "x": 20,
    "z": 125.18,
    "r": 11.688,
    "n": 5,
    "once": true
   }
  ],
  "asks": [
   [
    "Was she a good singer?",
    "I used to say, \"Ada, you'll curdle the milk.\" I'd give every sheep I own to hear her curdle it once more. Every sheep but Dorothy. Ada would understand about Dorothy."
   ]
  ],
  "area": {
   "x": 20,
   "z": 125.18,
   "r": 16.363
  },
  "offer": "My wife Ada used to sing those words while she worked. I lost her a year ago, and I can't remember how the song went on. But she stitched the words into our lambing blanket, and the blanket will tell us, if we can put it back together. The stags have torn it up and dragged it all over the thornbushes. Would you gather the pieces? And ask Hedda whether she remembers the rest.",
  "prog": "Gather the torn blanket from the thornbushes on the downs, then ask Hedda about the song.",
  "done": "\"Light, stay. Name, stay...\" And then there's a hole. The moths have had the last piece. Look at the stitches, though. She always pulled the thread too tight. There she is, Warden. There she is."
 },
 {
  "id": "gw_5",
  "name": "The Shepherd Who Was Two",
  "giver": "corwin",
  "req": [
   "gw_4"
  ],
  "lv": 11,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "kill",
    "m": "stag",
    "n": 6,
    "label": "Goldhorn Stags driven off the high pasture"
   },
   {
    "t": "use",
    "what": "gw_5_1",
    "n": 1,
    "label": "The oldest cairn opened"
   }
  ],
  "nodes": [
   {
    "what": "gw_5_1",
    "kind": "stones",
    "act": "Look under",
    "x": 10,
    "z": 149.91,
    "r": 6.494,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 10,
   "z": 149.91,
   "r": 9.092
  },
  "offer": "The night the inn's lantern went out, I woke up and noticed a second shepherd's crook by my door. I've hung my coat on it for thirty years and thought it was a peg. Then I remembered that somebody taught me to whistle, and I can't remember who. There were two shepherds in my family, Warden, and I've forgotten the other one. The oldest cairn on the downs has something buried under it. Drive off the stags and look, would you?",
  "prog": "Drive off the stags and look under the oldest cairn, east of Wayrest.",
  "done": "It's a slate and a tin whistle. The slate says, \"Property of Bettany Hale, older AND taller.\" She was my sister. I had a sister! She gave her name to keep the inn road lit, and she never told me. She knew that if she had, I'd have gone in her place. Oh, Bettany. You absolute goat."
 },
 {
  "id": "gw_6",
  "name": "Older and Taller",
  "giver": "corwin",
  "to": "hedda",
  "req": [
   "gw_5"
  ],
  "lv": 11,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "use",
    "what": "gw_6_0",
    "n": 1,
    "label": "The inn lantern lit again"
   }
  ],
  "nodes": [
   {
    "what": "gw_6_0",
    "kind": "post",
    "act": "Light",
    "x": -16.86,
    "z": 103.14,
    "r": 3.673,
    "n": 1,
    "once": true
   }
  ],
  "asks": [
   [
    "What if you do forget her?",
    "Then remind me, please. Tell me that she was taller. I'll hate that, and then I'll know it's true."
   ]
  ],
  "area": {
   "x": -16.86,
   "z": 103.14,
   "r": 5.142
  },
  "offer": "I ought to be angry with this Alder. I tried it for a whole morning, but he gave me my sister back. The trouble is that the inn is full of travellers, and without the lantern the moths are getting in. If we light it, I might forget Bettany again. So I want to try something. Light it, and I'll stand beside it and tell it every story I have about her. If a lantern burns names, let's see how it does on a story.",
  "prog": "Light the lantern by the inn at Wayrest.",
  "done": "He's been out there for two hours, telling that lantern about his sister. He's even doing her voice. And it hasn't gone out, Warden. It's brighter than it was! And I still remember her, too. She once put a frog in my bed. We lit the lantern and we still have her. How can that be?"
 },
 {
  "id": "gw_7",
  "name": "Not By Much",
  "giver": "hedda",
  "req": [
   "gw_6"
  ],
  "lv": 11,
  "tale": "Grandmother's Other Half",
  "obj": [
   {
    "t": "collect",
    "what": "gw_7_0",
    "n": 1,
    "label": "Grandmother's last recipe card found"
   },
   {
    "t": "kill",
    "m": "moth",
    "n": 5,
    "label": "Duskwing Moths seen off for good"
   }
  ],
  "nodes": [
   {
    "what": "gw_7_0",
    "kind": "paper",
    "act": "Find",
    "x": -16.86,
    "z": 103.14,
    "r": 3.673,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -16.86,
   "z": 103.14,
   "r": 5.142
  },
  "offer": "A lantern that burns, and nobody forgotten! I think Grandmother knew how it works. She must have known the second half of those words, and she'd have hidden it where only family would look. She used to say, \"When you finally learn to use enough pepper, look under the third step.\" I've always used enough pepper. Would you go and look anyway, and chase those moths off for good?",
  "prog": "Look near the inn for Grandmother's last recipe card.",
  "done": "It says, \"Not enough pepper. Also, dear, it is this: LIGHT, STAY. NAME, STAY TOO. The lampwrights were in a hurry and only said the first half, the fools. Somebody has to tell the story every night, or it does not hold. I would have told you sooner, but you never asked about my life, only about my pastry.\" Pass me the pepper, Warden. And my coat. Everybody with a lantern needs to hear this.",
  "item": {
   "n": "Folded-Sheet Travelling Cloak",
   "k": "a",
   "r": 3,
   "l": 11,
   "h": 118
  }
 },
 {
  "id": "qz_1",
  "name": "The Stone That Was Not Counted",
  "giver": "lise",
  "req": [
   "orders"
  ],
  "lv": 11,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "use",
    "what": "qz_1_0",
    "n": 3,
    "label": "Unnumbered stones studied"
   }
  ],
  "nodes": [
   {
    "what": "qz_1_0",
    "kind": "stones",
    "act": "Study",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [
   [
    "Perhaps you miscounted.",
    "I'm going to pretend that the wind said that."
   ]
  ],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "I've numbered every stone in this quarry, from one to four thousand and twelve. It took me six years, and I'm great fun at parties. This morning I counted them again, and there are four thousand and thirteen. Stones don't have children, Warden. One of them is new, or I've been missing it for six years. Would you look for stones without a painted number and tell me what you find?",
  "prog": "Look for stones without a painted number down in the quarry.",
  "done": "The first one is a boulder that rolled in, and the second one is Odo's lunch table. But the third! It's cut square and polished, and it's covered in lines where something has been chiselled off. It's been standing in the middle of my quarry the whole time. I've walked around it every day for six years, and I never once wondered why."
 },
 {
  "id": "qz_2",
  "name": "Three Hundred Scratches",
  "giver": "lise",
  "req": [
   "qz_1"
  ],
  "lv": 11,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "collect",
    "what": "qz_2_0",
    "n": 4,
    "label": "Pieces of the chiselled tool set found"
   },
   {
    "t": "kill",
    "m": "beetle",
    "n": 5,
    "label": "Ironshell Beetles kept off the stone"
   }
  ],
  "nodes": [
   {
    "what": "qz_2_0",
    "kind": "tools",
    "act": "Find",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "I cleaned that stone, and there were names on it. There were three hundred of them, and somebody has scratched out every single one. It wasn't done in anger, either. The work is far too neat. It was somebody's job. If I had the tools they used, I could tell you when it was done, but the beetles have dragged them all over the pit. Could you find the pieces? Beetles have no respect for evidence.",
  "prog": "Search the quarry floor for old tools. The beetles have been at them.",
  "done": "These have the lampwrights' mark on every handle. So the people who made the lanterns also made this stone, and they carved it with the name of everybody who gave one. Then they came back and scratched the names off again. Do you see why, Warden? By morning they'd forgotten who those people were. They thought they had made a mistake."
 },
 {
  "id": "qz_3",
  "name": "The Foreman's Opinion",
  "giver": "lise",
  "to": "pike",
  "req": [
   "qz_2"
  ],
  "lv": 12,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "talk",
    "who": "odo",
    "n": 1,
    "label": "Speak with Odo Brisk",
    "say": "A big square stone? The old lads called it the Sorry Stone. Every morning on the way down you touched it for luck, and you said \"sorry\". Nobody knew what we were sorry for. I did it for thirty years. I bumped my head on it every time, too, so I usually said it twice."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "What was wrong with that stone?",
    "He called it \"greyish\". It was slate, Warden. Slate!"
   ]
  ],
  "offer": "Foreman Pike wants to break up that stone and sell it for the wall at Wayrest. I told him it's priceless, and he said that everything is priceless until somebody asks. Please talk him out of it. Speak with Odo first, because he knows the old stories about it. I'd go to Pike myself, but the last time we argued about a stone we didn't speak until spring.",
  "prog": "Ask Odo Brisk about the old stone, then talk to Foreman Pike.",
  "done": "That's sentimental rubbish! We're a quarry! We sell stones! That's the one thing we do! ... The Sorry Stone, you say? My old dad used to touch that on his way down. ... Fine. It stays. But if anybody asks, I told you it was too heavy.",
  "area": {
   "near": "odo",
   "r": 14
  }
 },
 {
  "id": "qz_4",
  "name": "Who Paid Knox?",
  "giver": "pike",
  "req": [
   "qz_3"
  ],
  "lv": 12,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "loot",
    "m": "bandit",
    "item": "Grey-inked note",
    "n": 1,
    "ch": 0.3,
    "label": "A grey-inked note found"
   },
   {
    "t": "talk",
    "who": "mags",
    "n": 1,
    "label": "Speak with Mags Tallowby",
    "say": "A tall gent in grey gloves? He came by and asked whether my traps hurt. I said that was rather the point. So he bought six of them, my whole stock, and later I found them down the shaft with the springs taken out. There was a card on top. It said, \"With thanks. They have families.\" They're rats! But I haven't slept well since."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Bandits have been robbing my carts, and they always know which lantern on the road is going to be dark. SOMEBODY is telling them. I think it's that polite fellow in the grey gloves. He called me \"good foreman\", and I have a feeling he meant it. Search Knox Varrow's bandits for proof! Then ask Mags. She sees everybody who comes and goes.",
  "prog": "Search the Coppercut bandits for a note, then ask Mags Tallowby.",
  "done": "It's a letter to Knox. \"Mister Varrow, I will not be telling you when the lights go out, and please stop following me about. Stealing from people in the dark is not what this is for. Also, you have something in your beard.\" Ha! So he's not in on it. They just follow him and rob whoever's left in the dark. All right. I like him a little.",
  "area": {
   "near": "mags",
   "r": 14
  }
 },
 {
  "id": "qz_5",
  "name": "Reading a Scratch",
  "giver": "lise",
  "req": [
   "qz_4"
  ],
  "lv": 13,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "collect",
    "what": "qz_5_0",
    "n": 6,
    "label": "Lumps of soft chalk chipped out"
   },
   {
    "t": "kill",
    "m": "beetle",
    "n": 6,
    "label": "Ironshell Beetles driven back"
   }
  ],
  "nodes": [
   {
    "what": "qz_5_0",
    "kind": "chalk",
    "act": "Chip",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 6,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "I think I can read the names on that stone, even though they've been scratched out. When you carve a letter, you bruise the stone underneath it. If I rub chalk over the place, the bruise will show. It's the most exciting thing I've ever said out loud, and Pike fell asleep. Would you chip me some soft white chalk from the seams in the quarry? I want to read all three hundred.",
  "prog": "Chip soft chalk out of the quarry seams and keep the beetles busy.",
  "done": "It works! Bettany Hale. Osk. Ulla. Sunniva. Merrick. Tomas the Younger, and Tomas the Even Younger. I'll need months to do them all. But look at the one at the very top. It was cut much deeper than the others, over and over, as if somebody came back every year to do it again. It says \"Lark Quenn\", and there's a tiny candle next to it. Who do you suppose was still coming back, long after everybody had forgotten her?"
 },
 {
  "id": "qz_6",
  "name": "Four Thousand and Thirteen",
  "giver": "lise",
  "to": "pike",
  "req": [
   "qz_5"
  ],
  "lv": 14,
  "tale": "Stone Number Zero",
  "obj": [
   {
    "t": "use",
    "what": "qz_6_0",
    "n": 1,
    "label": "The stone raised at Pike's Camp"
   }
  ],
  "nodes": [
   {
    "what": "qz_6_0",
    "kind": "stones",
    "act": "Set",
    "x": 121.43,
    "z": 36.86,
    "r": 5.714,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 121.43,
   "z": 36.86,
   "r": 8
  },
  "offer": "A stone with three hundred names on it shouldn't stand down there in the dark with the beetles. I asked the diggers, and every one of them wants to help haul it up, even the lazy one. Would you raise it at Pike's Camp, where the carts go by and everybody can read it? Then tell Pike it's done. Break it to him gently. He doesn't like to be seen having feelings.",
  "prog": "Raise the stone at Pike's Camp, then tell Foreman Pike.",
  "done": "I only came out to check that it was straight. It's straight. There's dust in my eye. It's a QUARRY, there's ALWAYS dust! ... It says \"Merrick\" here. That's funny. Redhand, the bandit chief, used to talk about a Merrick. He was a good man in a pit, Redhand, before he went bad. Take this and go away.",
  "item": {
   "n": "The Surveyor's Correction",
   "k": "w",
   "r": 3,
   "l": 14,
   "d": 35
  }
 },
 {
  "id": "gj_1",
  "name": "What Is in the Jar?",
  "giver": "tamsin",
  "req": [
   "fenlilies"
  ],
  "lv": 12,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "talk",
    "who": "wenna",
    "n": 1,
    "label": "Speak with Old Wenna",
    "say": "The green jar? What green jar? Oh, that green jar. It's nothing. It's soup. It's very old soup. Tell Tamsin that some lids are on for a reason. And if either of you touches it, I'll know, and I'll put you in the blue one."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "She offered me tea.",
    "Did she drink some first? ... Then you're fine. Probably."
   ]
  ],
  "offer": "Something is wrong with Wenna. She forgets where the spoon is, and yesterday she called me \"Osk\". Then she wept, and she couldn't tell me who Osk was. I think it has to do with a green jar on her shelf. Every night she takes it down and holds it, and every morning she swears that she never touches it. Would you ask her about it? She likes you. She hasn't poisoned you even slightly.",
  "prog": "Ask Old Wenna about the green jar.",
  "done": "She told you it was soup? She told me it was pickled newt, and she told the carter it was his mother. So it's something she can't bear to say. All right. We'll have to be clever and find out some other way.",
  "area": {
   "near": "wenna",
   "r": 14
  }
 },
 {
  "id": "gj_2",
  "name": "The Lamp by the Water",
  "giver": "tamsin",
  "req": [
   "gj_1"
  ],
  "lv": 12,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "collect",
    "what": "gj_2_0",
    "n": 5,
    "label": "Lamplight sage cut"
   },
   {
    "t": "use",
    "what": "gj_2_1",
    "n": 1,
    "label": "The dead lamp in the fen studied"
   }
  ],
  "nodes": [
   {
    "what": "gj_2_0",
    "kind": "herb",
    "act": "Cut",
    "x": -132,
    "z": 17.91,
    "r": 10.39,
    "n": 5,
    "once": true
   },
   {
    "what": "gj_2_1",
    "kind": "coldlamp",
    "act": "Look at",
    "x": -131.09,
    "z": 3.73,
    "r": 1.558,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -132,
   "z": 17.91,
   "r": 14.546
  },
  "offer": "Wenna started forgetting things three nights ago. That same night the oldest lamp in the fen went out, the one on the deep path. There was a card on it, too. It said, \"With thanks. Your sister kept you after all.\" I don't know what it means, but I think the lamp and the jar belong together. Would you look at that lamp for me? And cut some lamplight sage while you're there. Wenna is calmer when it burns.",
  "prog": "Find the dead lamp on the deep path in the fen, and cut lamplight sage.",
  "done": "The lamp was empty? You don't mean burned out, you mean scooped out, with a spoon? And it was done years and years ago, long before the grey man came? Then the light has been somewhere else all this time. Somewhere like a green jar. Oh, Wenna. What did you do?"
 },
 {
  "id": "gj_3",
  "name": "Osk",
  "giver": "tamsin",
  "to": "wenna",
  "req": [
   "gj_2"
  ],
  "lv": 13,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "collect",
    "what": "gj_3_0",
    "n": 3,
    "label": "Wooden toys dug from the mud"
   }
  ],
  "nodes": [
   {
    "what": "gj_3_0",
    "kind": "relic",
    "act": "Dig out",
    "x": -140,
    "z": 5.18,
    "r": 9.091,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -140,
   "z": 5.18,
   "r": 12.727
  },
  "offer": "I found a doorstep out by the deep path, where nobody has lived for as long as I can remember. Next to it was a box of toys that some child had buried. I think Wenna grew up there, and I don't think she was alone. Would you dig up the rest of the toys? Put them on her table and don't say anything. I'll wait outside. The mist gets in my eyes. It's a swamp, it's always misty.",
  "prog": "Dig for wooden toys in the mud out on the fen and lay them on Wenna's table.",
  "done": "A duck, a boat, and a smaller duck. I carved these. He said that my duck looked like a potato, so I made him a smaller one out of spite. He was my little brother, Warden. I had a little brother called Osk. The lampwright said that somebody small would burn clear, so he walked into the water to be a lamp. He was nine."
 },
 {
  "id": "gj_4",
  "name": "An Old Woman's Theft",
  "giver": "wenna",
  "req": [
   "gj_3"
  ],
  "lv": 13,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "loot",
    "m": "wisp",
    "item": "Wisp glass",
    "n": 3,
    "ch": 0.6,
    "label": "Pieces of wisp glass"
   },
   {
    "t": "talk",
    "who": "tamsin",
    "n": 1,
    "label": "Speak with Tamsin Reed",
    "say": "She stole him back? Sixty years ago she rowed out in the dark, broke open a lantern, and scooped up her own brother with a soup ladle? ... That's the bravest thing I've ever heard. And she tells me off for running on the boards!"
   }
  ],
  "nodes": [],
  "asks": [
   [
    "I'm going to be a bit nice to you.",
    "Then do it quickly, and look at the wall."
   ]
  ],
  "offer": "I'll tell you what is in the jar, and then you'll sit there and not be nice to me. I forgot Osk, like everybody did. But I still had his duck, and when I looked at it, I almost knew. So I rowed out one night, took what was in the lamp, and put it in the green jar. While I hold it, I remember him. In the morning he's gone again. Now the jar is cracking, and if it breaks, I'll lose him for good. Bring me wisp glass to mend it, and tell Tamsin the truth.",
  "prog": "Gather wisp glass from the marsh wisps. Then tell Tamsin the truth.",
  "done": "That'll hold for a day or two, but not longer. I'm ninety-one, Warden, and I've done nothing all my life but keep a lid on. Don't write that down. Or do. It's rather good.",
  "area": {
   "near": "tamsin",
   "r": 14
  }
 },
 {
  "id": "gj_5",
  "name": "Say It Out Loud",
  "giver": "wenna",
  "req": [
   "gj_4"
  ],
  "lv": 14,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "talk",
    "who": "hedda",
    "n": 1,
    "label": "Speak with Hedda Brightwater",
    "say": "She has to tell his story, every night, or it doesn't hold. My grandmother wrote it down for me: \"Light, stay. Name, stay too.\" Corwin has been talking to our lantern for a week, and he's only just got his sister to the age of twelve. The light has never been better. And tell your Wenna that she's welcome here. I'll put the pepper in."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Tamsin says there's a lantern in Wayrest that burns while a shepherd still remembers his sister. That can't be. It's either the light or the name. I've had sixty years to find a way around it, and I've tried everything. I've tried things with toads. Go and ask the innkeeper how it's done. And if it's a trick, tell her that I know where the bad mushrooms grow.",
  "prog": "Ask Hedda Brightwater in Wayrest how the lantern can burn without anybody being forgotten.",
  "done": "You tell people about him? That's all it takes? I kept him secret for sixty years, so that nobody could take him away from me again. And that was the very thing that was losing him. Well. Isn't that just like me.",
  "area": {
   "near": "hedda",
   "r": 14
  }
 },
 {
  "id": "gj_6",
  "name": "The Lid",
  "giver": "wenna",
  "req": [
   "gj_5"
  ],
  "lv": 14,
  "tale": "The Green Jar",
  "obj": [
   {
    "t": "kill",
    "m": "wisp",
    "n": 6,
    "label": "Marsh Wisps kept away from the light"
   },
   {
    "t": "use",
    "what": "gj_6_1",
    "n": 1,
    "label": "Osk's lamp set free"
   },
   {
    "t": "talk",
    "who": "tamsin",
    "n": 1,
    "label": "Speak with Tamsin Reed",
    "say": "We told his story together. She did the ducks, and I did the voices. When she opened the jar, the light didn't go out, Warden. It went up! The whole deep path lit, all the way to the lake. She said, \"Look at him show off.\" I'd never seen her laugh with her teeth before. There are only four of them."
   }
  ],
  "nodes": [
   {
    "what": "gj_6_1",
    "kind": "post",
    "act": "Light",
    "x": -131.09,
    "z": 3.73,
    "r": 1.558,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -131.09,
   "z": 3.73,
   "r": 2.181
  },
  "offer": "I'm going to take the lid off. Osk belongs in his own lamp, by our old doorstep, and not in a jar on my shelf. The wisps will come for his light, because they always do, so keep them away while you set it free. I'll do the talking. I have sixty years of it saved up. When the lamp is lit, go and see to Tamsin. She'll tell you it's only the mist.",
  "prog": "Keep the wisps away, set the light free in the old lamp on the deep path, and then find Tamsin.",
  "done": "It's morning, and I still know him. Osk was nine. He couldn't say his Rs, and he told me my duck was a potato. Do you want to know what's in the blue jar, Warden? Newts. It has always just been newts. But you should have seen your face.",
  "item": {
   "n": "The Potato Duck Staff",
   "k": "w",
   "r": 3,
   "l": 14,
   "d": 35
  }
 },
 {
  "id": "ec_1",
  "name": "A Bowl for Nobody",
  "giver": "greta",
  "req": [
   "kindling"
  ],
  "lv": 15,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "talk",
    "who": "halvard",
    "n": 1,
    "label": "Speak with Halvard Stone",
    "say": "The empty chair at Greta's? You can't sit there, it's taken. Who by? Well, by... Hm. I've been Gate Warden for twenty years. I know the name of every soul in Frostwatch and most of the goats, and I've just told you that a chair is taken by nobody. I don't like that at all."
   },
   {
    "t": "talk",
    "who": "brann",
    "n": 1,
    "label": "Speak with Brann Coldiron",
    "say": "I mend that chair every winter. It's always the left arm that goes, as if somebody leans on it to laugh. But nobody sits there, Warden. You tell me how an empty chair wears out."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "Who eats the bowl?",
    "Halvard does, at midnight, when he thinks I'm asleep. That isn't the point."
   ]
  ],
  "offer": "I have forty regulars at my lodge, and every night I ladle out forty-one bowls. I put the last one down by the empty chair near the fire. Every night I think, \"Greta, you old fool, who is that for?\" And I've never once been able to stop myself. Somebody must know who sits there. Would you ask Halvard at the gate and Brann at the forge?",
  "prog": "Ask Halvard at the gate and Brann at the forge about the empty chair.",
  "done": "So all of us walk around that chair, and none of us can say why. We've done it for thirty years! Well, I won't have it. I run a respectable lodge. If somebody is dining here, then they have a name, and I'm going to find out what it is.",
  "area": {
   "near": "halvard",
   "r": 14
  }
 },
 {
  "id": "ec_2",
  "name": "The Warden Not on the List",
  "giver": "halvard",
  "req": [
   "ec_1"
  ],
  "lv": 16,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "collect",
    "what": "ec_2_0",
    "n": 4,
    "label": "Old wardens' badges found"
   },
   {
    "t": "kill",
    "m": "frostwolf",
    "n": 5,
    "label": "Frostfang Wolves cleared from the old post"
   }
  ],
  "nodes": [
   {
    "what": "ec_2_0",
    "kind": "relic",
    "act": "Dig out",
    "x": -37.96,
    "z": -140,
    "r": 5.181,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -37.96,
   "z": -140,
   "r": 7.253
  },
  "offer": "I think Greta's missing guest was a warden. I keep the roll of every warden there has ever been, and thirty-one years ago there's a gap in it. It says Halvard Stone, Brannoc Vell, then nothing, then Aldous Pell. I always thought the pen was wet. But we held the ridge post that winter, and I remember four bunks. We each wore a badge. Would you clear the wolves off the old post and dig for them? If I'm right, there are four.",
  "prog": "Search the snow on Frostfang Ridge, by the old warden post, for four badges.",
  "done": "This one is mine, this one is Brannoc's, and this one is Aldous's. There's a bite out of it, and that's a long story. And the fourth one says \"Ulla\". There's no second name. She used to say that she didn't have one yet, but she was hoping to win one at cards. Oh. How do I know that, Warden?"
 },
 {
  "id": "ec_3",
  "name": "Won It at Cards",
  "giver": "halvard",
  "to": "aldous",
  "req": [
   "ec_2"
  ],
  "lv": 16,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "talk",
    "who": "brannoc",
    "n": 1,
    "label": "Speak with Brannoc Vell",
    "say": "Ulla. ... Say it again. That was the winter Hoarfang stirred in his sleep. Somebody lit the lantern by his den, he went quiet, and we had a feast. I wept all through it, and I told everybody it was the onions. There were no onions, Warden. We hadn't seen an onion since October."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "There were four of us on that ridge, so the other two must have known Ulla as well. Speak with Captain Brannoc first. He ought to know who he has lost. Then go to Aldous, and go gently. He was the best sword we had. He came down off that ridge and never carried a sword again, and he couldn't tell any of us why. I don't think he knows.",
  "prog": "Speak with Captain Brannoc, then with Aldous Pell.",
  "done": "Ulla. I trap foxes for a living, Warden. I was the best sword on the wall, and one morning I put it down and took up foxes. I've been asking myself why for thirty years. We were going to be married in the spring. She said she'd win my surname off me at cards.",
  "area": {
   "near": "brannoc",
   "r": 14
  }
 },
 {
  "id": "ec_4",
  "name": "A Hand of Cards",
  "giver": "aldous",
  "req": [
   "ec_3"
  ],
  "lv": 17,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "collect",
    "what": "ec_4_0",
    "n": 5,
    "label": "Playing cards dug out of the snow"
   },
   {
    "t": "kill",
    "m": "bear",
    "n": 4,
    "label": "Rimeback Bears driven off the den path"
   }
  ],
  "nodes": [
   {
    "what": "ec_4_0",
    "kind": "paper",
    "act": "Find",
    "x": -45.45,
    "z": -149.36,
    "r": 9.091,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -45.45,
   "z": -149.36,
   "r": 12.727
  },
  "offer": "She must have lit the lantern by Hoarfang's den, and she never told me she was going. But she never went anywhere without her pack of cards, and she couldn't walk past a rock without scratching a rude word on it. She'd have left something for me. Would you dig for her cards in the snow on that path? The bears won't like it. Explain it to them.",
  "prog": "Search the path to Hoarfang's den for old playing cards. Beware of the bears.",
  "done": "These are the four aces and a joker. Four aces! It took me thirty-one years to find out that she was cheating. And she's written on the joker. \"Aldous. You would have gone, so I got up early. Do not be sad. You will not know how.\" Oh, love. Oh, you magnificent cheat."
 },
 {
  "id": "ec_5",
  "name": "The Best Sword on the Wall",
  "giver": "aldous",
  "to": "greta",
  "req": [
   "ec_4"
  ],
  "lv": 17,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "talk",
    "who": "ilse",
    "n": 1,
    "label": "Speak with Sister Ilse",
    "say": "He asked me for something to help him forget again. I have a tea for that, and I had the cup in my hand. Then he laughed at one of those cards, all by himself, and I poured the tea on the fern. The fern no longer remembers that it's a fern. It's doing very well."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The man in the grey gloves sat in the snow outside my door last week. I thought he'd come to rob the traps, so I shouted at him. All he said was, \"She talks about you constantly.\" I asked Sister Ilse for a tea that would make me forget Ulla again. But I've changed my mind. Tell Ilse that I don't want it. Then go and tell Greta who the chair is for.",
  "prog": "Tell Sister Ilse that Aldous does not want the tea, then bring Greta the name.",
  "done": "It's Ulla's! Of course it is! She sat there with her boots on my hearth, she cheated everybody in this room, and we loved her. She owes me for eleven suppers! Halvard! HALVARD! Put that bowl DOWN! She's having it tonight!",
  "area": {
   "near": "ilse",
   "r": 14
  }
 },
 {
  "id": "ec_6",
  "name": "Forty-One",
  "giver": "greta",
  "req": [
   "ec_5"
  ],
  "lv": 17,
  "tale": "The Empty Chair",
  "obj": [
   {
    "t": "use",
    "what": "ec_6_0",
    "n": 1,
    "label": "The den lantern lit with a story"
   },
   {
    "t": "talk",
    "who": "aldous",
    "n": 1,
    "label": "Speak with Aldous Pell",
    "say": "I told it all. I did the aces, the boots, and the time she bet the Captain's trousers and won. I thought it would hurt, and it did. But the lantern lit, and I still have her. Did you see that? The light just winked, Warden. She's doing it on purpose."
   }
  ],
  "nodes": [
   {
    "what": "ec_6_0",
    "kind": "post",
    "act": "Light",
    "x": -16.03,
    "z": -145.99,
    "r": 3.886,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -16.03,
   "z": -145.99,
   "r": 5.44
  },
  "offer": "The lantern by the den is dark now, and Hoarfang won't sleep long without it. But I won't have Ulla forgotten a second time to keep it lit. A carter told me about an innkeeper down south who tells her lamp stories, and it burns, and nobody is forgotten. Everybody in this lodge has a story about Ulla. So tonight we'll climb up there and tell them. Light the lantern for us, Warden. Aldous will go first.",
  "prog": "Light the lantern on the ridge above the lodge, then stand with Aldous for a while.",
  "done": "Tonight I ladled out forty-one bowls, and there were forty-one of us to eat them. It's the first time in thirty years that the number came out right. Sit with us, Warden. Not in that chair! ... Oh, go on, then. She would have dealt you in.",
  "item": {
   "n": "Ulla's Fifth Ace",
   "k": "c",
   "r": 3,
   "l": 17,
   "cr": 14,
   "rg": 10
  }
 },
 {
  "id": "tg_1",
  "name": "The Thing We Quarrelled About",
  "giver": "hesk",
  "req": [
   "h_ylva"
  ],
  "lv": 19,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "talk",
    "who": "ylva",
    "n": 1,
    "label": "Speak with Keeper Ylva",
    "say": "Hesk wrote to me? We haven't spoken for fifty years, and she sends the Warden with a letter. \"Dear Ylva, I am sorry about the thing. Do you remember what the thing was?\" ... I don't. I've been furious with that woman since I was sixteen, and I have no idea what it was about. Don't tell her that. It's all I've got."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "What if it was your fault?",
    "Then I want a second Warden."
   ]
  ],
  "offer": "Ylva and I used to be closer than sisters. Then one winter we had a terrible quarrel, and she walked over the mountains to live among the graves. That was fifty years ago. This morning I tried to remember what the quarrel was about, and I can't. Not one word of it! Would you take her this letter and ask her? Do it casually, as if I know.",
  "prog": "Take Mother Hesk's letter to Keeper Ylva at the Hushbarrows.",
  "done": "She doesn't remember either? I haven't eaten a plum in fifty years, because she likes plums! Two people don't forget the same thing by accident, Warden. Something is wrong here, and it isn't only that we're stubborn. Although we're also stubborn.",
  "area": {
   "near": "ylva",
   "r": 14
  }
 },
 {
  "id": "tg_2",
  "name": "Three Sets of Footprints",
  "giver": "ylva",
  "req": [
   "tg_1"
  ],
  "lv": 19,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "collect",
    "what": "tg_2_0",
    "n": 3,
    "label": "Small things found by the third barrow"
   },
   {
    "t": "kill",
    "m": "wight",
    "n": 5,
    "label": "Barrow Wights laid to rest"
   }
  ],
  "nodes": [
   {
    "what": "tg_2_0",
    "kind": "relic",
    "act": "Find",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "After you left, I found a drawing that I made as a girl. It's Hesk and me, holding hands. But there's a gap between us, Warden, as wide as a person, and there are three sets of footprints in the snow. Somebody was there. We used to play by the third barrow. Would you look there for anything a child might have dropped? The dead are out, but they were always dreadful company.",
  "prog": "Search around the third barrow in the Hushbarrows. Lay any wights to rest.",
  "done": "You found a bone comb, a sling and a ribbon. The comb is mine, and the sling was Hesk's. But look at this ribbon. It's tied in a knot that I invented, and I only ever taught it to two people. That explains the crows. Every morning I say \"good morning, you three\" to them, and there are only two crows."
 },
 {
  "id": "tg_3",
  "name": "The Best Skater on the Mere",
  "giver": "ylva",
  "to": "tova",
  "req": [
   "tg_2"
  ],
  "lv": 19,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "talk",
    "who": "garrow",
    "n": 1,
    "label": "Speak with Garrow Flint",
    "say": "My mother told a story about three girls. \"The loud one, the clever one, and Sunniva.\" I always thought Sunniva was some kind of weather. The loud one is Hesk, before you ask. Nobody has ever needed to ask."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "There was a third girl, and neither of us can remember her. Garrow Flint's mother used to look after us, and he knows all of her stories, although he tells them badly and puts bears in. Ask him whether there were three of us. Then go to Tova at Glimmermere and ask about the ice. When I think about the gap in that drawing, Warden, I can smell ice.",
  "prog": "Ask Garrow Flint in Kettlehearth, then Tova Strand at Glimmermere.",
  "done": "Sunniva? Shh, don't let the crabs hear you. ... My gran used to say that name when the ice sang. \"That's Sunniva, going round again.\" There are big loops cut into the deep ice, Warden, like the ones a skater makes. They're fresh every morning. I've never dared to tell anybody.",
  "area": {
   "near": "garrow",
   "r": 14
  }
 },
 {
  "id": "tg_4",
  "name": "Loops in the Ice",
  "giver": "tova",
  "req": [
   "tg_3"
  ],
  "lv": 20,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "use",
    "what": "tg_4_0",
    "n": 4,
    "label": "Skate marks followed on Glimmermere"
   },
   {
    "t": "kill",
    "m": "icecrab",
    "n": 5,
    "label": "Icecrust Crabs moved along quietly"
   }
  ],
  "nodes": [
   {
    "what": "tg_4_0",
    "kind": "loops",
    "act": "Follow",
    "x": 48,
    "z": -142.09,
    "r": 9.091,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 48,
   "z": -142.09,
   "r": 12.727
  },
  "offer": "The loops start by the old fishing lamps and go right out to the middle of the mere. I've only ever followed them halfway. I told myself it was because of the crabs. It wasn't the crabs. It was the singing. Would you follow them to the end and see where they stop? Please be quiet. I'll be right behind you. A long way behind you, but right behind you.",
  "prog": "Follow the skate marks out on Glimmermere. Quietly.",
  "done": "There's a lamp down in the ice, and it's still burning? So that's what keeps the deep hole from freezing over. That's why my gran's boat always came home! Somebody has been skating round and round that lamp for fifty years to keep it warm. I'll have to apologise to her. I thought she was a crab."
 },
 {
  "id": "tg_5",
  "name": "The Loud One",
  "giver": "tova",
  "to": "hesk",
  "req": [
   "tg_4"
  ],
  "lv": 20,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "talk",
    "who": "mott",
    "n": 1,
    "label": "Speak with Mott Ashby",
    "say": "I've got a crate here that nobody ever came for. It's older than I am! The label says, \"Skates, one pair, red. For S. Paid for by H. and Y., half each. Do not tell her.\" I've tried to sell them for years, and they don't fit anybody. It's as if they refuse to. Take them, my friend. No charge."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I think the skater is the girl they've both forgotten, and Mother Hesk ought to know. I'd tell her myself, but there are people in Kettlehearth. There's one more thing. Every winter Mott tries to sell me the same old pair of red skates, and last night I dreamed about them. Would you get them from Mott and take them to Hesk? And please don't tell her that I called her friend a crab.",
  "prog": "Collect the parcel from Mott in Kettlehearth and take it to Mother Hesk.",
  "done": "They're red. She wanted red. We bought them for her birthday, Ylva and I. But that winter the ice was breaking up with the boats still out, and the lampwright said that somebody had to go into the lamp. So we drew straws. ... I held the straws, Warden, and I cheated. I couldn't bear for it to be Ylva. And Ylva saw me do it. That's what we quarrelled about.",
  "area": {
   "near": "mott",
   "r": 14
  }
 },
 {
  "id": "tg_6",
  "name": "Short Straw",
  "giver": "hesk",
  "to": "ylva",
  "req": [
   "tg_5"
  ],
  "lv": 20,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "collect",
    "what": "tg_6_0",
    "n": 5,
    "label": "Winter plums dug out of the snow"
   }
  ],
  "nodes": [
   {
    "what": "tg_6_0",
    "kind": "goldherb",
    "act": "Dig up",
    "x": 100,
    "z": -130.95,
    "r": 7.329,
    "n": 5,
    "once": true
   }
  ],
  "asks": [
   [
    "You were children.",
    "We were. That isn't an excuse, but thank you. It's a very good try."
   ]
  ],
  "area": {
   "x": 100,
   "z": -130.95,
   "r": 10.261
  },
  "offer": "I cheated so that it wouldn't be Ylva. I meant it to be me, you understand. But there were three straws, and I miscounted, and Sunny drew the short one. By morning we had both forgotten her. All that was left was that we were angry. Dig up some winter plums by the hot springs and take them to Ylva. Then tell her everything, even the part about the counting.",
  "prog": "Dig up some winter plums near the hot springs, and take them to Ylva with the truth.",
  "done": "So she tried to take it herself, and she miscounted. I've hated that woman for fifty years for being sixteen and bad at sums. ... These are terrible plums. They're the worst plums I've ever eaten. Help me find my boots, Warden. I'm going to see my friend."
 },
 {
  "id": "tg_7",
  "name": "You Three",
  "giver": "ylva",
  "req": [
   "tg_6"
  ],
  "lv": 21,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "use",
    "what": "tg_7_0",
    "n": 1,
    "label": "Sunniva's lamp lit with a story"
   },
   {
    "t": "kill",
    "m": "icecrab",
    "n": 5,
    "label": "Icecrust Crabs kept off the ice"
   }
  ],
  "nodes": [
   {
    "what": "tg_7_0",
    "kind": "post",
    "act": "Light",
    "x": 45.45,
    "z": -142.09,
    "r": 2.597,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 45.45,
   "z": -142.09,
   "r": 3.636
  },
  "offer": "I'm sixty-six years old, and I walked over a mountain in the snow. Hesk opened her door and said, \"You're letting the heat out.\" So we're friends again. Now, the grey man left a card by the mere, but he hasn't touched Sunniva's lamp. The card says, \"She asked me to wait for you two.\" So we're going out there to tell her everything. I shall be clever, and Hesk will be loud. Light the lamp for us, and please keep the crabs off.",
  "prog": "Go out on Glimmermere, light Sunniva's lamp, and keep the crabs away.",
  "done": "We left the red skates out on the ice for her. In the morning they were gone, and there were loops from one shore to the other. There were three sets of them, Warden. I don't skate. I have a bad hip. But when I woke up, there was snow on my boots."
 },
 {
  "id": "tg_8",
  "name": "What the Crows Knew",
  "giver": "ylva",
  "to": "hesk",
  "req": [
   "tg_7"
  ],
  "lv": 21,
  "tale": "Two Girls and a Letter",
  "obj": [
   {
    "t": "talk",
    "who": "brannoc",
    "n": 1,
    "label": "Speak with Brannoc Vell",
    "say": "So the Keeper of the Hushbarrows isn't at the Hushbarrows. She's in Kettlehearth, arguing about plums. Good. Tell her to stay as long as she likes. I have enough wardens to watch a hill. If the dead kings need something, they can shout."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I'm staying in Kettlehearth for the winter. Somebody has to teach Hesk to count. Tell Captain Brannoc in Frostwatch that another Keeper will have to say good night to the dead kings for a while. Then tell Hesk that I'll be late for supper, because I'm going down to look at the ice. She'll shout. Let her. I've missed it.",
  "prog": "Tell Captain Brannoc in Frostwatch that Ylva is taking the winter off, then tell Mother Hesk that she will be late.",
  "done": "Late? She's been late for FIFTY YEARS! ... Do you hear that, Warden? I'm shouting at Ylva again. Oh, that feels good. Here, take this. Sunny would have wanted somebody quick to have it.",
  "item": {
   "n": "Coat of the Red Skater",
   "k": "a",
   "r": 4,
   "l": 21,
   "h": 236
  },
  "area": {
   "near": "brannoc",
   "r": 14
  }
 },
 {
  "id": "np_1",
  "name": "He Turned Himself In",
  "giver": "ostrava",
  "req": [
   "o_fires"
  ],
  "lv": 21,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "talk",
    "who": "quenn_gate",
    "n": 1,
    "label": "Speak with Alder Quenn",
    "say": "Good evening, Warden. We have nearly met several times. My name is Alder Quenn. Do sit down. I am afraid the bench is damp, but I have asked for a cloth. There is a very old lantern above the Captain's gate, and there is a person in it. I gave myself up because I wanted the Captain to ask me about it before I did anything. I find that people prefer to be asked."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "He mended the lock?",
    "It was sticking. Now it closes beautifully. I am furious."
   ]
  ],
  "offer": "I have a prisoner, and I did not arrest him. A tall man in grey gloves walked up to my gate in a blizzard and said, \"I believe you are looking for me.\" I had never heard of him! He has been in my cell for three days. He has made his bed, he has mended the lock, and he has written me a thank-you card for the soup. My guards like him. Go and find out what he wants.",
  "prog": "Speak with the prisoner at Northgate.",
  "done": "So this is the man who has been putting out the lanterns. And he told you that every light we have is a person. I have two hundred soldiers under that lantern, Warden, and an army of madmen outside. I cannot afford for that to be true. So find out whether it is.",
  "area": {
   "near": "quenn_gate",
   "r": 14
  }
 },
 {
  "id": "np_2",
  "name": "Unlocked",
  "giver": "ostrava",
  "req": [
   "np_1"
  ],
  "lv": 21,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "collect",
    "what": "np_2_0",
    "n": 4,
    "label": "Quenn's scattered papers found"
   },
   {
    "t": "kill",
    "m": "snowhulk",
    "n": 3,
    "label": "Snowhulks cleared off the road"
   }
  ],
  "nodes": [
   {
    "what": "np_2_0",
    "kind": "paper",
    "act": "Find",
    "x": 6.85,
    "z": -145.21,
    "r": 4.857,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 6.85,
   "z": -145.21,
   "r": 6.8
  },
  "offer": "The prisoner says that he was carrying letters when he came up the road, three hundred years of them, and that the storm blew them away. If he is lying, you will find nothing. If he is telling the truth, I do not want the Rimecult to get them first. Search the road, and watch out for hulks. And if you see that the cell door is open, I know. It is always open. He says it gets stuffy.",
  "prog": "Search the snow along the road near Northgate for the prisoner's papers.",
  "done": "\"Day 1. Her name is Lark. She hums when she cannot find her shoes. Day 2. Her name is Lark.\" He wrote it on every page, every day. Look at the last one. It says, \"Day 109,574.\" I had prepared a speech about the law. I do not think that I am going to give it."
 },
 {
  "id": "np_3",
  "name": "How to Build a Lamp",
  "giver": "runa",
  "req": [
   "np_2"
  ],
  "lv": 21,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "talk",
    "who": "quenn_gate",
    "n": 1,
    "label": "Speak with Alder Quenn",
    "say": "I was the lampwrights' apprentice, so mostly I swept up. There was one old lantern that never went out, and every town wanted a copy. But our copies went out each night, and then the Old Hungers stirred. One evening my master wept, and my wife Lark said, \"Try me.\" She thought that it would be for an hour. I wrote her name on my hand while I still knew it. In the morning I did not know what it meant, but I went over it again in ink, and again every day after that. One day she came back to me."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I've taken the gate lantern apart and put it back together, and now I need a drink. There's no wick in it, and there's no oil. It's a very well-made box with a very kind feeling inside. I build hinges, Warden. I'm not qualified for this! The grey fellow knows how the lanterns were made. Ask him, and get him to use small words. Then bring me the small words.",
  "prog": "Ask the prisoner how the lanterns are made.",
  "done": "He wrote her name on his hand every day for three hundred years? I once forgot my own name day because I was busy with a bucket. Right. If somebody built these lanterns, then somebody can build them better. Hold my tongs.",
  "area": {
   "near": "quenn_gate",
   "r": 14
  }
 },
 {
  "id": "np_4",
  "name": "Better",
  "giver": "runa",
  "to": "ostrava",
  "req": [
   "np_3"
  ],
  "lv": 22,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "collect",
    "what": "np_4_0",
    "n": 5,
    "label": "Good gate iron mined"
   },
   {
    "t": "loot",
    "m": "zealot",
    "item": "Blue cult iron",
    "n": 3,
    "ch": 0.5,
    "label": "Pieces of blue cult iron"
   }
  ],
  "nodes": [
   {
    "what": "np_4_0",
    "kind": "ore",
    "act": "Mine",
    "x": 30,
    "z": -163.91,
    "r": 6.494,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 30,
   "z": -163.91,
   "r": 9.092
  },
  "offer": "I've found out why he's in such a hurry. The lamps are cracked, Warden. They've been burning on half a spell for three hundred years, and the names inside are wearing thin. After another winter some of them will be gone, and then nobody can ever bring those people back. He didn't tell you that, did he? No, he wouldn't want to be a bother. I'm going to build a new frame. Bring me good iron, and some of that blue iron the zealots wear. Then tell the Captain what I told you.",
  "prog": "Mine iron near Northgate and take blue iron from the Rimecult zealots. Then see the Captain.",
  "done": "They are wearing thin? And he sits in my cell and tells me that the soup is lovely. Warden, I have been holding the wrong man. He let me do it, because it seemed to be important to me."
 },
 {
  "id": "np_5",
  "name": "The Man Who Told Them",
  "giver": "ostrava",
  "req": [
   "np_4"
  ],
  "lv": 22,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "loot",
    "m": "zealot",
    "item": "Letter to Skaldrun",
    "n": 1,
    "ch": 0.3,
    "label": "A letter to Skaldrun found"
   },
   {
    "t": "kill",
    "m": "zealot",
    "n": 6,
    "label": "Rimecult Zealots defeated"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Somebody has taught the Rimecult about the lanterns. They know exactly which ones to break, and they know that winter wakes when they do it. My guards say that Quenn must have told them, but I no longer believe it. The zealots carry letters. Fight your way through them at the cairns, and get me one that names the person behind this.",
  "prog": "Defeat Rimecult zealots at the cairns and search them for letters.",
  "done": "\"To Skaldrun. The masters burned one name and made a lamp. We shall burn thousands, and make a sun. Break the lights of the north, and let the old wolf wake. I will see to the south. Solenne.\" He means to build a sun out of people, Warden. And I have read that name before. It is in Quenn's letters. Solenne was his pupil.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "np_6",
  "name": "Goodbye, and Thank You",
  "giver": "ostrava",
  "to": "quenn_gate",
  "req": [
   "np_5"
  ],
  "lv": 22,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "use",
    "what": "np_6_0",
    "n": 1,
    "label": "The gate lantern lit with a story"
   }
  ],
  "nodes": [
   {
    "what": "np_6_0",
    "kind": "brazier",
    "act": "Light",
    "x": 2,
    "z": -156.27,
    "r": 1.558,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 2,
   "z": -156.27,
   "r": 2.181
  },
  "offer": "The gate lantern went out last night. Quenn did not touch it. It simply wore through. For about a minute we all remembered her: Captain Rosalind Marsh, who held this gate before there was a gate. Runa has built the new frame. My soldiers have lined up, and each of them has said something true about somebody they have lost. It was the longest night of my career. Light it, Warden, and then tell Quenn whether it worked. He has been pretending not to watch.",
  "prog": "Light the new gate fire at Northgate, then tell the prisoner.",
  "done": "It is burning, and you still know who she is? With only words? ... Forgive me. I have been putting them out one by one, and all that time I was missing the other half of a sentence. I was there when they said the first half, Warden. I was sweeping. If only I had listened. I must go south. I once taught somebody something very dangerous, and he was an excellent student."
 },
 {
  "id": "np_7",
  "name": "An Empty Cell",
  "giver": "runa",
  "to": "maudrey",
  "req": [
   "np_6"
  ],
  "lv": 22,
  "tale": "The Polite Prisoner",
  "obj": [
   {
    "t": "talk",
    "who": "ostrava",
    "n": 1,
    "label": "Speak with Captain Ines Ostrava",
    "say": "He is gone, and the bed is made. He left a card for every guard, by name, and he asks after their children. Mine has only one line. It says, \"Captain: next time, do ask.\" I command the whole north, and I have been told off by stationery."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "He has left, hasn't he? He took nothing but my smallest hammer, and he left me the finest file I've ever seen, so I believe I've been traded with. Look in on the Captain, because she'll be stamping. Then go down the pass to Reeve Maudrey in Murkholm and ask whether he came through. He once asked me, very quietly, whether the road to the drowned abbey was still there. I didn't like how he asked it.",
  "prog": "See Captain Ostrava, then carry word to Reeve Maudrey in Murkholm.",
  "done": "A man in grey gloves? Yes, he came through at dusk. He stopped at the edge of the planks and looked out at the abbey for an hour, in the rain, with his hat off. I took him some eel pie. He said, \"You should not be kind to me here.\" Then he ate all of it. What did that man do at our abbey, Warden?",
  "item": {
   "n": "Runa's Second-Smallest Hammer",
   "k": "w",
   "r": 4,
   "l": 22,
   "d": 62
  },
  "area": {
   "near": "ostrava",
   "r": 14
  }
 },
 {
  "id": "bb_1",
  "name": "One Bell Too Many",
  "giver": "tull",
  "req": [
   "u_sage"
  ],
  "lv": 24,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "talk",
    "who": "cobb",
    "n": 1,
    "label": "Speak with Cobb Marsh",
    "say": "The bells? Ding, that's the old abbot up in his tower. Then dong, a bit lower, that's the other fellow. What other fellow? Well, now that you mention it, there's only one abbot. ... Warden, I've been out on that water every night for twenty years, listening to a bell that nobody is ringing. I'd like to be let off the boat now."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "Under the bed?",
    "The floor is very firm. Spiritually as well."
   ]
  ],
  "offer": "I light the lamps in Murkholm, and I tell the hour by the abbey bell. It rings once every dusk. But for some weeks now it has rung twice. The first ring comes from the tower. The second one comes from under the water. Would you ask Cobb the eelcatcher whether he hears it, too? I'm a man of faith, so I'm not frightened. I've only been sleeping under the bed because it's good for my back.",
  "prog": "Ask Cobb the eelcatcher about the bells.",
  "done": "So he hears it, too. I was hoping you'd tell me that I was imagining things. I've never in my life hoped so hard to be mad.",
  "area": {
   "near": "cobb",
   "r": 14
  }
 },
 {
  "id": "bb_2",
  "name": "Lights Under the Water",
  "giver": "tull",
  "to": "iska",
  "req": [
   "bb_1"
  ],
  "lv": 25,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "use",
    "what": "bb_2_0",
    "n": 4,
    "label": "Drowned lanterns followed"
   },
   {
    "t": "kill",
    "m": "shambler",
    "n": 5,
    "label": "Fenrot Shamblers cleared from the way"
   }
  ],
  "nodes": [
   {
    "what": "bb_2_0",
    "kind": "coldlamp",
    "act": "Follow",
    "x": -60,
    "z": -400,
    "r": 17.143,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -60,
   "z": -400,
   "r": 24
  },
  "offer": "There are lights down there as well. Every night they move through the black water in a line, like people walking with candles. They go toward Reedwatch, and then they turn to the abbey. Would you follow them and see where they come from? Then ask Iska. She keeps the watch out there, so she must have seen them. I've always taught that a lamp in the mire is a promise. I'd like to know who has been making promises on the bottom.",
  "prog": "Follow the lights along the western causeway to Reedwatch. The shamblers follow them too.",
  "done": "Yes, I see them every night at the same hour. I count them. There are always sixty-one. I didn't put it in my report. The last scout who wrote \"sixty-one ghosts\" in a report had to count boots for a month. That was me. I was the scout."
 },
 {
  "id": "bb_3",
  "name": "Sixty-One",
  "giver": "iska",
  "req": [
   "bb_2",
   "nl_vows"
  ],
  "lv": 28,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "collect",
    "what": "bb_3_0",
    "n": 4,
    "label": "Brothers' tokens lifted from the mud"
   },
   {
    "t": "talk",
    "who": "orvel",
    "n": 1,
    "label": "Speak with Abbot Orvel",
    "say": "Sixty-one. Yes. You know how our great lantern fell, because I told you. A hundred of us were pulling on it. When the water came, some let go and swam, and sixty-one would not. I had hold of the bell rope, and it pulled me up like a bucket. I've rung that bell for a hundred years, so that they could find their way home. They do hear it. They come to the door every night. But they can't remember their own names, so they can't answer me."
   }
  ],
  "nodes": [
   {
    "what": "bb_3_0",
    "kind": "relic",
    "act": "Lift",
    "x": 118,
    "z": -478,
    "r": 10,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -478,
   "r": 14
  },
  "offer": "I looked up that number. On the night the great lantern fell, the whole abbey went under in an hour. Some of the monks got out, and sixty-one of them didn't. Every brother wore a token with his name on it, so there must be some left in the mud. Find a few. Then ask Abbot Orvel what happened that night, and ask him gently. He gives people biscuits when he's sad, and they're terrible.",
  "prog": "Search the mud by the Drowned Abbey for the brothers' tokens. Then speak with Abbot Orvel.",
  "done": "So they're still down there, holding on, because not one of them wants to be the first to let go. And they come to the door every night, and nobody can call them in. I want to shoot something, Warden, and there's nothing here to shoot. Fine. I'll count boots."
 },
 {
  "id": "bb_4",
  "name": "Who Told Them?",
  "giver": "orvel",
  "req": [
   "bb_3"
  ],
  "lv": 28,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "collect",
    "what": "bb_4_0",
    "n": 1,
    "label": "A sealed card pulled from the mud"
   },
   {
    "t": "kill",
    "m": "sentinel",
    "n": 4,
    "label": "Drowned Sentinels turned aside"
   }
  ],
  "nodes": [
   {
    "what": "bb_4_0",
    "kind": "paper",
    "act": "Pull out",
    "x": 118,
    "z": -478,
    "r": 10,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -478,
   "r": 14
  },
  "offer": "I told you how my house broke, Warden, but I left something out. We had a guest that week. He wore grey gloves, and he had lovely manners. He told the grey brothers that a lantern burns people's names. He told the gold brothers what would wake if one went out. Each side heard only half of it, and by the end of the week they were fighting. I've kept hold of a great anger for a long time, and I'd like to know whether he ever gave us a thought. I believe he left something where the gate stood. Would you look?",
  "prog": "Search the mud where the abbey gate stood. The Drowned Sentinels still guard it.",
  "done": "It's addressed to me, and it's a hundred years late. \"I told one half of your house one thing, and the other half the other, and I thought I had been helpful. It cost sixty-one people. I have put away my gloves. I do not ask for anything. A. Q.\" And he kept to that. For a hundred years he didn't touch a single lantern. He only began again this autumn, when the old names started to fade."
 },
 {
  "id": "bb_5",
  "name": "The Hour of Candles",
  "giver": "orvel",
  "to": "maudrey",
  "req": [
   "bb_4"
  ],
  "lv": 29,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "collect",
    "what": "bb_5_0",
    "n": 4,
    "label": "Casks of abbey lamp oil found"
   },
   {
    "t": "talk",
    "who": "nessa",
    "n": 1,
    "label": "Speak with Nessa Brack",
    "say": "Candles for sixty-one people? For the abbey? I sell those at two coppers each. ... Put your purse away. Put it away, I said. And if you tell anyone in this town that I gave something for free, I'll say you stole it, and I'll charge you for the wick."
   }
  ],
  "nodes": [
   {
    "what": "bb_5_0",
    "kind": "keg",
    "act": "Bring up",
    "x": -60,
    "z": -400,
    "r": 17.143,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -60,
   "z": -400,
   "r": 24
  },
  "offer": "Last night I remembered something. On the night we lost them, it was my turn to light the candles for supper. Then the shouting began, and I ran for the bell, and I never did light them. I should like to do it now, if it isn't too late. Nessa has candles, and there's oil in the old casks along the causeway. And would you ask the Reeve whether Murkholm would come? I haven't had a full house in quite some time.",
  "prog": "Find the lamp oil on the causeway, get candles from Nessa, and ask the Reeve to bring the town.",
  "done": "Will we come? Of course we will! This town stands on sticks in a swamp because nobody here has ever known when to leave. I'll bring everyone. I'll bring Cobb. I'll make Cobb WASH."
 },
 {
  "id": "bb_6",
  "name": "Sixty-One Names",
  "giver": "orvel",
  "req": [
   "bb_5"
  ],
  "lv": 29,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "use",
    "what": "bb_6_0",
    "n": 6,
    "label": "Candles for the brothers lit"
   },
   {
    "t": "talk",
    "who": "tull",
    "n": 1,
    "label": "Speak with Brother Tull",
    "say": "I read the tokens out, and the whole town said each name back. When we came to Brother Pell, somebody under the water said, \"Present.\" He sounded a bit bored, as if it were roll call. Then all of them did it, Warden, all sixty-one! And I wasn't afraid at all. I've moved back up on top of the bed."
   }
  ],
  "nodes": [
   {
    "what": "bb_6_0",
    "kind": "brazier",
    "act": "Light",
    "x": 118,
    "z": -470,
    "r": 10,
    "n": 6,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -470,
   "r": 14
  },
  "offer": "Light the candles on the high ground by the abbey, Warden. Brother Tull will read the names from the tokens, and I'll ring the bell. If my brothers hear their own names, they may remember how to answer. And if they answer, I can finally tell them that supper is ready. It was turnip. I remember that they weren't looking forward to it.",
  "prog": "Light the candles by the Drowned Abbey, then speak with Brother Tull.",
  "done": "The second bell didn't ring tonight. It doesn't need to. They're all in. ... Do you know, he was here? He stood at the back, in the reeds, with his hat in his hands. I had a hundred years of shouting ready for that man. Then I said, \"You had better have a biscuit.\" He ate the whole thing. He's braver than I thought."
 },
 {
  "id": "bb_7",
  "name": "The Student",
  "giver": "orvel",
  "to": "saffa",
  "req": [
   "bb_6"
  ],
  "lv": 30,
  "tale": "The Bell That Rings Twice",
  "obj": [
   {
    "t": "kill",
    "m": "bogfolk",
    "n": 5,
    "label": "Blackmire Raiders kept from the south road"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "We talked until the candles burned down. He told me that he once had a pupil, a clever, frightened boy, and that he taught him how names can burn. That boy is High Priest Solenne now. He's gathering people in the desert, and not one at a time. Alder has gone after him alone. He left you a card, and it says, \"I should like, this once, to be stopped in time.\" Clear the raiders off the south road, and go to Captain Saffa in Dunehold.",
  "prog": "Clear the Blackmire raiders, then travel south to Captain Saffa in Dunehold.",
  "done": "A tall man in grey gloves? He walked out of the pass two nights ago, thanked my sentry for his service, and went into the open desert with an umbrella. I told my men, \"That's either a saint or an idiot.\" We have a wager on it. Come in, Warden. A caravan came home this morning with nobody in it, and I think that belongs to the same story.",
  "item": {
   "n": "Robe of the Sixty-Second Brother",
   "k": "a",
   "r": 4,
   "l": 30,
   "h": 345
  },
  "area": {
   "r": 14
  }
 },
 {
  "id": "cv_1",
  "name": "Nobody at the Reins",
  "giver": "oren",
  "req": [
   "ds0_0"
  ],
  "lv": 30,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "collect",
    "what": "cv_1_0",
    "n": 3,
    "label": "Pages of the caravan's ledger found"
   },
   {
    "t": "kill",
    "m": "jackal",
    "n": 5,
    "label": "Dunerunner Jackals driven from the wagons"
   }
  ],
  "nodes": [
   {
    "what": "cv_1_0",
    "kind": "paper",
    "act": "Find",
    "x": 60,
    "z": 289.91,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [
   [
    "You write down the camels' names?",
    "And their birthdays. Beatrice is on Thursday. Don't change the subject, I'm trying not to cry."
   ]
  ],
  "area": {
   "x": 60,
   "z": 289.91,
   "r": 13.636
  },
  "offer": "Forty of my camels came home last night without a single driver. There was still warm tea in the pot. I looked in my book to see who I'd sent out, and I found the names of all forty camels. But where the drivers' names should be, there's nothing, not even a blot. And I can't remember them, Warden! I don't know whether I sent six people or sixty. Some pages blew off the wagons. Please find them for me.",
  "prog": "Search the dunes east of Dunehold for pages of the caravan's ledger. The jackals got there first.",
  "done": "It says there were twenty-two bunks and twenty-two cups. So that's twenty-two people. And one of the cups has \"Papa\" written on it, in a child's writing. It was standing in my own tent, Warden. Whose cup is that? Who calls me Papa?"
 },
 {
  "id": "cv_2",
  "name": "Paid in Advance",
  "giver": "oren",
  "to": "saffa",
  "req": [
   "cv_1"
  ],
  "lv": 31,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "talk",
    "who": "ilsa",
    "n": 1,
    "label": "Speak with Ilsa Ketter",
    "say": "I followed your camels' tracks back. Twenty-two sets of boots walk away from the wagons in one line, and all of them are in step. Nobody walks in step in sand. You cannot even do it on purpose. They went west, and so did the people of at least four other caravans. Nobody in this town has said a word about it, because none of us knew that anybody was missing."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Somebody paid me for that trip in advance, in gold coins with a sun on them. I thought, \"What a trusting customer.\" I'm an old fool with a full purse, Warden. Ask Ilsa what tracks she found around the wagons, and then tell the Captain. If you need me, I'll be with Beatrice. She's a very good listener for a camel.",
  "prog": "Ask Ilsa Ketter what tracks she found, then tell Captain Saffa.",
  "done": "That's Solenne's gold. First he stole grain, and then he stole water. Now he steals people, and he does it so well that their own mothers don't know they're gone. How am I supposed to put up a poster? \"MISSING: somebody\"?",
  "area": {
   "near": "ilsa",
   "r": 14
  }
 },
 {
  "id": "cv_3",
  "name": "Missing: Somebody",
  "giver": "saffa",
  "req": [
   "cv_2"
  ],
  "lv": 31,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "collect",
    "what": "cv_3_0",
    "n": 5,
    "label": "Boots and belongings collected"
   },
   {
    "t": "kill",
    "m": "raider",
    "n": 5,
    "label": "Dustveil Raiders stopped from looting"
   }
  ],
  "nodes": [
   {
    "what": "cv_3_0",
    "kind": "boots",
    "act": "Collect",
    "x": 80,
    "z": 299.73,
    "r": 9.091,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 80,
   "z": 299.73,
   "r": 12.727
  },
  "offer": "I went through my own barracks. I have a hundred beds, and I have eighty-one soldiers. All week I've been telling the quartermaster that we have beds to spare, and I was pleased about it! They took nineteen of my people, and I never noticed. The walkers dropped things along the way, and now the raiders are picking them over. Bring me whatever you can. I'll lay it all out in the square, and everyone can look at it until something hurts.",
  "prog": "Gather what the walkers left behind on the dunes. Keep the Dustveil Raiders off it.",
  "done": "It worked. A woman picked up a boot and stood there. Then she hit it with her fist and said, \"He never ties them!\" She still doesn't know his name. But she has the boot, and nobody is going to take it off her. Good. That's how we start."
 },
 {
  "id": "cv_4",
  "name": "An Umbrella in the Desert",
  "giver": "halim",
  "req": [
   "cv_3"
  ],
  "lv": 32,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "talk",
    "who": "ilsa",
    "n": 1,
    "label": "Speak with Ilsa Ketter",
    "say": "The man with the umbrella? He passed me at noon, dressed for a funeral, and walked west toward the white salt. I shouted at him to drink some water. He stopped and wrote that down. Then he asked whether I had ever lost anybody. I said that everyone has. He said, \"Say who it was. Out loud, today, before the sun goes down.\" It was my brother. I had not said his name for years, Warden."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "A gentleman with an umbrella stayed at my shrine for one night. I asked whether he had come to put out my lantern. \"No,\" he said, \"I have given that up. I only want to sit with him.\" Then he told me who is in there. It is a boy called Yusuf, who watched goats and was afraid of moths. I have swept this step for thirty years, and I never knew to say good night to him. Ask Ilsa which way the gentleman went. I should like to send some food after him.",
  "prog": "Ask Ilsa Ketter which way the man with the umbrella went.",
  "done": "He went into the white salt, on foot, and he has not packed a lunch. He is three hundred years old, Warden. One would think that he had learned. I have been thinking about that boy and his moths. There are always moths around my lantern, so I have started to shoo them away, and the light has got better. I feel that I have been a poor host.",
  "area": {
   "near": "ilsa",
   "r": 14
  }
 },
 {
  "id": "cv_5",
  "name": "Good Night, Yusuf",
  "giver": "halim",
  "to": "oren",
  "req": [
   "cv_4"
  ],
  "lv": 32,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "use",
    "what": "cv_5_0",
    "n": 3,
    "label": "Pass lamps lit with a story"
   },
   {
    "t": "kill",
    "m": "dustdevil",
    "n": 4,
    "label": "Dust Devils kept off the shrine road"
   }
  ],
  "nodes": [
   {
    "what": "cv_5_0",
    "kind": "post",
    "act": "Light",
    "x": 57.82,
    "z": 196.82,
    "r": 1,
    "n": 1,
    "once": true
   },
   {
    "what": "cv_5_0",
    "kind": "post",
    "act": "Light",
    "x": 58.73,
    "z": 228.82,
    "r": 1,
    "n": 1,
    "once": true
   },
   {
    "what": "cv_5_0",
    "kind": "post",
    "act": "Light",
    "x": 58.36,
    "z": 248.82,
    "r": 1,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 58.36,
   "z": 222.82,
   "r": 29.091
  },
  "offer": "The new words have come down the road to us: \"Light, stay. Name, stay too.\" So tonight we are going to light the three lamps of the pass. We will tell them about Yusuf, and about everybody else we can think of. When you have lit them, please send Oren to me. He is trying to remember somebody. And a man who knows forty birthdays has room in his head for one name more.",
  "prog": "Light the three lamps of the Sunward Pass, then fetch Oren Saltwhistle.",
  "done": "I stood under that light with the cup in my hand, and I talked. I said how she does her hair, and that she won't eat dates. I didn't even know who I was talking about. And then I did, Warden! NADIA! She's my daughter! She drives the second wagon, she's nineteen, and she's going to be so ANGRY with me!"
 },
 {
  "id": "cv_6",
  "name": "Nadia's Wagon",
  "giver": "oren",
  "req": [
   "cv_5"
  ],
  "lv": 33,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "loot",
    "m": "raider",
    "item": "Temple ledger",
    "n": 1,
    "ch": 0.3,
    "label": "A temple ledger taken"
   },
   {
    "t": "kill",
    "m": "prowler",
    "n": 4,
    "label": "Dune Prowlers cleared off the trail"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "My Nadia is out there somewhere, and all the others with her. The raiders sell their loot to Solenne's temple, so one of them will have a ledger. Thieves write everything down, because they never trust each other. Find it, and we'll know where she is. And clear the prowlers off the trail, so she can come home. I'd go with you, but I run like a camel, and I don't mean fast. I mean that people point.",
  "prog": "Take a temple ledger from the Dustveil Raiders, and clear the prowlers off the trail.",
  "done": "\"One hundred and four walkers. Names taken. Bodies sent to dig at the temple.\" They're digging! That means they're alive, Warden! They've only forgotten who they are. Well, she may have forgotten. I haven't, not any more. I've written it on my hand.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "cv_7",
  "name": "Eighty-One and Nineteen",
  "giver": "saffa",
  "to": "nadira",
  "req": [
   "cv_6"
  ],
  "lv": 33,
  "tale": "The Caravan That Paid in Advance",
  "obj": [
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "Tell the Captain this. Tomorrow I'm going to drive forty camels to that temple. I'm going to shout \"Nadia\" at the wall until somebody comes out or it falls down. ... She says I should wait for the Warden? Then I'll practise. NADIA! You see? I have the lungs for it."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "There are a hundred and four people inside that temple. I have eighty-one soldiers, and a man who wants to attack it with camels. We need friends, Warden. Calm Oren down first. Then go to Nadira in Palmwell and ask her for help, because her people know that desert better than anyone. And look at their well while you're there. I hear that it has started to talk.",
  "prog": "Calm Oren down, then travel to Nadira Palmward in Palmwell.",
  "done": "So Solenne has been taking people from Dunehold as well. I had hoped it was only us. Of course we'll help. But come here first, and put your ear to the well. ... You heard it, didn't you? It said, \"Who is it?\" It has been asking that all week, Warden, and it never waits for an answer.",
  "item": {
   "n": "Beatrice's Birthday Lance",
   "k": "w",
   "r": 4,
   "l": 33,
   "d": 102
  },
  "area": {
   "near": "oren",
   "r": 14
  }
 },
 {
  "id": "wl_1",
  "name": "Who Is It?",
  "giver": "nadira",
  "req": [
   "ds3_0"
  ],
  "lv": 33,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "collect",
    "what": "wl_1_0",
    "n": 4,
    "label": "Jars of well water drawn from the springs"
   },
   {
    "t": "talk",
    "who": "mara",
    "n": 1,
    "label": "Speak with Mara Quill",
    "say": "A talking well! How marvellous. How horrible. How marvellous. Water carries sound, you see, and stone holds on to it. If people shouted down a well for a thousand years, I suppose it might start to join in. So the real question is what they've been shouting. I must look into that. And would you ask it what it had for breakfast? That tells you so much about a person."
   }
  ],
  "nodes": [
   {
    "what": "wl_1_0",
    "kind": "keg",
    "act": "Fill",
    "x": -20,
    "z": 348.82,
    "r": 6.494,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -20,
   "z": 348.82,
   "r": 9.092
  },
  "offer": "This well has given us water for a thousand years, and it has never said a word. Then our lantern began to fade. The water turned salty, and the well started to speak. Now only the children will go near it. I want to know where the salt gets in. Draw me some water from every spring around the oasis, so that I can taste it. And ask Mara what she makes of the voice. Bring a chair. She thinks at length.",
  "prog": "Draw water from the springs around the oasis, then ask Mara Quill about the voice.",
  "done": "This one is salty, and so is this one. This one is sweet. And the last one tastes of goodbye. I'm sorry, but I don't have a better word for it. I've been in charge of water for a long time, Warden, and that is what a goodbye tastes like."
 },
 {
  "id": "wl_2",
  "name": "A Thousand Years of Goodbyes",
  "giver": "mara",
  "req": [
   "wl_1"
  ],
  "lv": 34,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "collect",
    "what": "wl_2_0",
    "n": 4,
    "label": "Old well stones copied"
   },
   {
    "t": "kill",
    "m": "kite",
    "n": 5,
    "label": "Carrion Kites scared from the stones"
   }
  ],
  "nodes": [
   {
    "what": "wl_2_0",
    "kind": "stones",
    "act": "Copy",
    "x": 10.91,
    "z": 348.82,
    "r": 7.143,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 10.91,
   "z": 348.82,
   "r": 10
  },
  "offer": "There's a very old custom here, and nobody can tell me where it comes from. When somebody leaves Palmwell for good, they say their name down the well. Isn't that lovely? But why do they do it? I think the old carved stones around the oasis explain it. Would you copy them for me? And shoo the kites away. They keep stealing my pencils, and I believe they're nesting in my second hat.",
  "prog": "Copy the carved stones around the oasis and keep the kites off them.",
  "done": "\"Tell it to the water, and the water will tell it back.\" This is five hundred years older than the lanterns, Warden! These people kept names simply by saying them, over and over, and nobody ever had to be forgotten. The lampwrights didn't invent anything. They copied half of this, badly and in a hurry. As a scholar I'm appalled. As a scholar I've also done exactly that."
 },
 {
  "id": "wl_3",
  "name": "Something in the Pipes",
  "giver": "nadira",
  "to": "tobi",
  "req": [
   "wl_2"
  ],
  "lv": 34,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "kill",
    "m": "snapper",
    "n": 6,
    "label": "Reedsnappers cleared from the inlet"
   },
   {
    "t": "collect",
    "what": "wl_3_1",
    "n": 3,
    "label": "Sun-stamped plugs hauled out"
   }
  ],
  "nodes": [
   {
    "what": "wl_3_1",
    "kind": "relic",
    "act": "Haul out",
    "x": -20,
    "z": 348.82,
    "r": 6.494,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -20,
   "z": 348.82,
   "r": 9.092
  },
  "offer": "Our well remembers everybody who ever said goodbye to it. If I were a man who stole names, I'd want to shut it up. And now Tobi says there's something hard and round stuck in the inlet, and that it isn't a fish. He knows because he tried to cook one. Clear out the snappers, pull out whatever is in there, and show it to Tobi.",
  "prog": "Clear the snappers from the oasis inlet and haul out whatever is blocking it.",
  "done": "See? I told you it isn't a fish! I boiled one for two hours. Look, it's got a little sun stamped on top. That's the mark of those temple people! But listen, now that it's out, the water's running. It's laughing! And I know that laugh, Warden. That's my uncle. He left when I was six. He said he was going out for bread."
 },
 {
  "id": "wl_4",
  "name": "One Careful Owner",
  "giver": "yusel",
  "req": [
   "wl_3"
  ],
  "lv": 35,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "loot",
    "m": "sanddead",
    "item": "Sun-stamped collar",
    "n": 3,
    "ch": 0.5,
    "label": "Sun-stamped collars found"
   },
   {
    "t": "talk",
    "who": "rafi",
    "n": 1,
    "label": "Speak with Rafi Wain",
    "say": "That crate? I carried it from the temple road down to Yusel. A man in a robe paid me. He never asked my name, which is rude. Then he told me that soon it wouldn't matter, which is even ruder. I'm the youngest of the Wains, and people have been forgetting my name since the day I was born. It's Rafi. Write it down."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "You introduced yourself to your wife?",
    "She said it was the best conversation we've had in years."
   ]
  ],
  "offer": "I'm an honest trader, mostly. A man sold me a crate of brass collars, very cheap, and I thought they were for camels. Then I tried one on. Don't ask me why. For about an hour I didn't know who I was. It was very peaceful, but my wife had to fetch me home, and I introduced myself to her. I think Solenne uses them, Warden. The Sandbound Dead wear them, too. Get me a few so I can see how they work, and ask Rafi who sent that crate.",
  "prog": "Take sun-stamped collars from the Sandbound Dead in the Bonefield, then ask Rafi Wain about the crate.",
  "done": "So that's how he does it! It isn't a spell at all. It's a collar. It takes your name and leaves you your legs, and then you walk wherever he wants. And I sold two of these to a nice lady with a goat. I'm going to buy them back at four times the price, and I won't even complain. Look at me, Warden. I'm growing as a person.",
  "area": {
   "near": "rafi",
   "r": 14
  }
 },
 {
  "id": "wl_5",
  "name": "The Bones Had a Name",
  "giver": "mara",
  "to": "nadira",
  "req": [
   "wl_4"
  ],
  "lv": 35,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "collect",
    "what": "wl_5_0",
    "n": 4,
    "label": "Pieces of the great name-stone dug up"
   },
   {
    "t": "kill",
    "m": "marrow",
    "n": 5,
    "label": "Marrow Crawlers driven off the dig"
   }
  ],
  "nodes": [
   {
    "what": "wl_5_0",
    "kind": "mound",
    "act": "Dig up",
    "x": -108,
    "z": 329.91,
    "r": 11.039,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -108,
   "z": 329.91,
   "r": 15.455
  },
  "offer": "You've seen the giant bones in the west. I've always asked what died there, and I should have asked who. There's one word that the well keeps repeating, and it's far too big to be a person's name. I think it belongs to those bones. An old name-stone lies broken under the Bonefield. Would you dig up the pieces and take them to Nadira? The well can read it to us.",
  "prog": "Dig up the broken name-stone in the Bonefield, then bring it to Nadira.",
  "done": "Hush, and listen to it. ... \"Ashmaw's brother.\" We always thought there were four Old Hungers, Warden. There were five. One of them lay down in the desert to die, and people came and sat with him. They told him his name, over and over, until he wasn't hungry any more. Nobody killed him. They kept him company."
 },
 {
  "id": "wl_6",
  "name": "Speak Up",
  "giver": "nadira",
  "req": [
   "wl_5"
  ],
  "lv": 36,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "use",
    "what": "wl_6_0",
    "n": 2,
    "label": "Well lanterns lit with a story"
   },
   {
    "t": "kill",
    "m": "basilisk",
    "n": 5,
    "label": "Oasis Basilisks kept from the gathering"
   }
  ],
  "nodes": [
   {
    "what": "wl_6_0",
    "kind": "post",
    "act": "Light",
    "x": -20,
    "z": 348.82,
    "r": 6.494,
    "n": 2,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -20,
   "z": 348.82,
   "r": 9.092
  },
  "offer": "Everybody in Palmwell is coming to the well tonight, and each of us will say one name. It can be somebody who left, or somebody who died, or somebody who went out for bread. If the well can keep names without burning anyone, then so can our lanterns. Even Yusel is coming, and he's closing the shop! Light the two lanterns for us and keep the basilisks away. Last year one of them ate the drum.",
  "prog": "Light the two lanterns by the oasis and keep the basilisks away.",
  "done": "It went on until dawn, and the well said every one of those names back to us. Then it said one that nobody had given it: \"Alder Quenn.\" He must have stood here years ago and said goodbye to himself, just in case. That's what the custom is for, Warden. He doesn't think he's coming back."
 },
 {
  "id": "wl_7",
  "name": "Sweet Water",
  "giver": "nadira",
  "to": "garrick",
  "req": [
   "wl_6"
  ],
  "lv": 36,
  "tale": "What the Well Remembers",
  "obj": [
   {
    "t": "talk",
    "who": "tobi",
    "n": 1,
    "label": "Speak with Tobi Ferrow",
    "say": "I caught a fish, a proper sweet-water one! I named him Uncle, and then I put him back in. And the well said \"Bread,\" and I heard that laugh again, and I had to go and lie down in the reeds. It's a very good day, Warden. It's a bit much, but it's a good one."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The water is sweet again, and all of Palmwell will stand with Dunehold. Look in on Tobi before you go, because he's weeping on a fish. Then take a message to Redcliff for me. Since this morning the well has been repeating one name, and it isn't one of ours. It says \"Merrick Redhand\". The only other Redhand I know is Garrick, the foreman there. Ask him who Merrick is.",
  "prog": "See Tobi Ferrow, then travel to Garrick Redhand at Redcliff Post.",
  "done": "Merrick? No, I don't know any Merrick. I'm an only child. I had a very quiet childhood. It was just me and my bunk bed. ... Why did I have a bunk bed?",
  "item": {
   "n": "A Name Said Twice",
   "k": "c",
   "r": 4,
   "l": 36,
   "cr": 35,
   "rg": 32
  },
  "area": {
   "near": "tobi",
   "r": 14
  }
 },
 {
  "id": "rh_1",
  "name": "The Top Bunk",
  "giver": "garrick",
  "req": [
   "ds5_0"
  ],
  "lv": 35,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "collect",
    "what": "rh_1_0",
    "n": 3,
    "label": "Two boys' things found in the canyon"
   },
   {
    "t": "kill",
    "m": "cliffkite",
    "n": 5,
    "label": "Cliffscream Kites driven from the old camp"
   }
  ],
  "nodes": [
   {
    "what": "rh_1_0",
    "kind": "relic",
    "act": "Find",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "The brigands in this canyon call themselves the Redhands. That's my name! For years I've told everyone that they took it to spite me. But why would they? I'm not famous. I'm a foreman, and I like soup. And now I can't stop thinking about that bunk bed. I grew up at the old digging camp in the canyon. Would you look there for anything that shows who slept in the top bunk? I always say it was me. But Warden, I'm afraid of heights.",
  "prog": "Search the canyon for the old digging camp where Garrick grew up. Beware of the kites.",
  "done": "There are two slings here, and two bowls, and a plank from our door. \"Garrick and Merrick. KEEP OUT. This means Mum.\" The bad writing is mine. The good writing is his. He was always better at... He was always... Who was he, Warden? I had a brother!"
 },
 {
  "id": "rh_2",
  "name": "A Brigand's Handwriting",
  "giver": "garrick",
  "to": "vey",
  "req": [
   "rh_1"
  ],
  "lv": 36,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "loot",
    "m": "brigand",
    "item": "Ransom note",
    "n": 1,
    "ch": 0.3,
    "label": "A ransom note found"
   },
   {
    "t": "talk",
    "who": "lin",
    "n": 1,
    "label": "Speak with Lin Asharra",
    "say": "A brother whom nobody can remember? He was one of the first. Solenne wanted to know what would happen if you took a name and put it nowhere, not even in a lamp. It was a trial. Afterwards he called it \"waste\". They let the man go in the desert, because who would come to look for him? I held the door for them, Warden. I remember that it was a heavy door."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The chief of those brigands sends me ransom notes, and I always throw them away. \"Give me your payroll, Redhand, or else.\" Now I want to see his writing. Get me one of his notes, and I'll hold it next to that plank. Then ask Lin at Ashcamp about brothers who get forgotten. She used to pray with those temple people, so she'll know what they do. And show it all to Vey. He can track a man by the way he sulks.",
  "prog": "Get a ransom note from the Redhand Brigands, ask Lin Asharra at Ashcamp, then see Vey Sandstep.",
  "done": "It is the same writing as on the plank, so the brigand chief is his brother. And look at these tracks. Every night that man walks up to the edge of Redcliff, stands there and looks at Garrick's window. Then he goes home again. I thought he was planning a raid. He is not planning anything. He is lonely, and he does not know who for.",
  "area": {
   "near": "lin",
   "r": 14
  }
 },
 {
  "id": "rh_3",
  "name": "He Takes the Same Path",
  "giver": "vey",
  "req": [
   "rh_2"
  ],
  "lv": 36,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "use",
    "what": "rh_3_0",
    "n": 3,
    "label": "Tracker's strings set"
   },
   {
    "t": "kill",
    "m": "scorpion",
    "n": 5,
    "label": "Redcliff Scorpions cleared off the path"
   }
  ],
  "nodes": [
   {
    "what": "rh_3_0",
    "kind": "trap",
    "act": "Set",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "I want Merrick to stop and talk, but he has a crossbow and no manners. So here is my plan. We hang strings with little bells across the path that he always takes. When a man walks into a bell, he feels foolish, and a man who feels foolish will talk. It works on bears, too, but the conversation is worse. Clear out the scorpions, and hang three strings for me.",
  "prog": "Set the tracker's strings in the canyon and clear the scorpions off the path.",
  "done": "It worked. He went ting-ting-ting, sat down on a rock, and said, \"Why do I always come here?\" I told him, \"You have a brother, and he likes soup.\" He threw a shoe at me and ran away. But he looked back, Warden. And he left the other shoe."
 },
 {
  "id": "rh_4",
  "name": "Soup",
  "giver": "garrick",
  "req": [
   "rh_3"
  ],
  "lv": 37,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "collect",
    "what": "rh_4_0",
    "n": 5,
    "label": "Desert onions picked"
   },
   {
    "t": "kill",
    "m": "brigand",
    "n": 5,
    "label": "Redhand Brigands sent home"
   }
  ],
  "nodes": [
   {
    "what": "rh_4_0",
    "kind": "goldherb",
    "act": "Pick",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "If I were out there and nobody knew who I was, I'd want Mum's soup. It was awful. It was made of onions and hope. So I'm going to cook it, put it out on that rock where he sits, and wait. Would you pick me some desert onions? And keep the rest of his gang away for the evening. They aren't invited. Well, not to the first one.",
  "prog": "Pick desert onions in the canyon, and send the brigands home for the night.",
  "done": "He came. He sat down on the other side of the rock and took a mouthful. He said, \"That's disgusting,\" and I said, \"You always say that,\" and he said, \"I ALWAYS say that!\" After that, neither of us could say anything for some time."
 },
 {
  "id": "rh_5",
  "name": "Two Redhands",
  "giver": "garrick",
  "to": "vey",
  "req": [
   "rh_4"
  ],
  "lv": 37,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "use",
    "what": "rh_5_0",
    "n": 1,
    "label": "A lamp lit for Merrick"
   },
   {
    "t": "talk",
    "who": "garrick",
    "n": 1,
    "label": "Speak with Garrick Redhand",
    "say": "I told that lamp everything I had. I told it how he pushed me into the river, and how he jumped in after me. He was sitting right there, pretending to clean his crossbow. When the lamp caught, he looked up and said, \"Garrick, you still owe me a sling.\" He knows me, Warden! And I'm never going to pay him back for that sling, or he'll have no reason to visit."
   }
  ],
  "nodes": [
   {
    "what": "rh_5_0",
    "kind": "post",
    "act": "Light",
    "x": 119.09,
    "z": 382.64,
    "r": 1.169,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 119.09,
   "z": 382.64,
   "r": 1.637
  },
  "offer": "Merrick knows the soup, but he still doesn't know me. They say you have to tell a lamp about somebody, out loud, and mean it. So light me one, Warden. I've never made a speech. When they made me foreman, I said \"right then\", and we all went home. But I think I've got a few things to say about my brother. Come and find me when it's burning. Then let Vey know, because there's money on this.",
  "prog": "Light a lamp at Redcliff, hear Garrick out, then tell Vey.",
  "done": "Ha! Then Osric owes me ten silver. I said that it would take a week, and he said never. I have followed every kind of beast there is through that canyon, Warden. And the hardest one to bring in was a man with one shoe."
 },
 {
  "id": "rh_6",
  "name": "The Brigands of Redcliff Post",
  "giver": "garrick",
  "to": "osric",
  "req": [
   "rh_5"
  ],
  "lv": 38,
  "tale": "The Other Redhand",
  "obj": [
   {
    "t": "kill",
    "m": "tguard",
    "n": 5,
    "label": "Temple Wardens thinned on the west road"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Merrick's whole gang were let go in the desert, just like him. That's forty people without names, robbing carts because nobody ever told them they were anything else. So he asked them in for soup, and now I employ forty brigands. The paperwork is a DISGRACE. But they know a back way into the temple! Clear the temple guards off the west road, and tell Captain Osric at Ashcamp that we're coming.",
  "prog": "Clear Temple Wardens from the road west, then report to Captain Osric Vane at Ashcamp.",
  "done": "Let me count. That's eighty-one soldiers, forty camels, a town with a talking well, and forty brigands with a soup kitchen. Warden, I've been out here for two years with nine men and a broken drum. Give me a moment. I'm going to be very stern again in a moment.",
  "item": {
   "n": "Merrick's Other Shoe",
   "k": "w",
   "r": 4,
   "l": 38,
   "d": 117
  },
  "area": {
   "r": 14
  }
 },
 {
  "id": "an_1",
  "name": "The Heavy Door",
  "giver": "osric",
  "req": [
   "ds6_0"
  ],
  "lv": 37,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "talk",
    "who": "lin",
    "n": 1,
    "label": "Speak with Lin Asharra",
    "say": "He sent you to ask me why. They all ask that in the end. Ask me something else. I know the prayers and the watches, and I know which step creaks. ... No? Then bring me my prayer beads. I threw them off the temple road on the night I left. If they are still out there, I will tell you why. I rather hoped that they would not be."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "We're going to attack that temple soon, and Lin will be our guide. So I need to be sure of her, Warden. She knows everything about the place, and she'll answer any question except one. She won't say why she joined. I don't think she's a spy. I think it's worse than that. Go and ask her. You have the sort of face that people tell things to.",
  "prog": "Ask Lin Asharra why she joined the Temple of the Sun.",
  "done": "She didn't say no. For Lin, that's practically a hug. So go and find the beads.",
  "area": {
   "near": "lin",
   "r": 14
  }
 },
 {
  "id": "an_2",
  "name": "Prayer Beads",
  "giver": "lin",
  "req": [
   "an_1"
  ],
  "lv": 38,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "collect",
    "what": "an_2_0",
    "n": 3,
    "label": "Prayer beads found"
   },
   {
    "t": "kill",
    "m": "cultist",
    "n": 5,
    "label": "Sunscorned Cultists defeated"
   }
  ],
  "nodes": [
   {
    "what": "an_2_0",
    "kind": "relic",
    "act": "Find",
    "x": -80,
    "z": 407,
    "r": 7.792,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -80,
   "z": 407,
   "r": 10.909
  },
  "offer": "The beads are red glass. I threw them as far as I could, and then I ran. I have good aim, so they could be anywhere between here and the temple stairs. The cultists will not let you search in peace. Some of them are very young. If they run away, let them go. I ran, too.",
  "prog": "Search along the temple road for red glass beads.",
  "done": "There were twelve beads on that string, one for each year, and you have found three. That is about right. That is how much of her I have left. ... I had a little girl, Warden. I know it only because of the beads. She made them for me, and I cannot remember her face."
 },
 {
  "id": "an_3",
  "name": "Why",
  "giver": "lin",
  "req": [
   "an_2"
  ],
  "lv": 38,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "talk",
    "who": "tamsa",
    "n": 1,
    "label": "Speak with Elder Tamsa",
    "say": "Lin's child? Yes, I have dreamed of her. I see a lamp in a stone room. It burns very brightly, and it sings rude songs. Solenne keeps it close to him. Hers was the first name he ever took, and it frightens him, because it will not wear out. Tell Lin that. And tell her that the songs are VERY rude."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "My daughter had a fever. Solenne came, with his kind voice, and said, \"If she gives her name to the sun, she will burn forever and never be ill.\" She laughed, because she thought that it was a game. By morning I had forgotten her. I was weeping, and I did not know why, and he told me that it was joy. So I joined him out of gratitude, and I served him for six years. That is why, Warden. Ask Tamsa whether she has ever dreamed of a child. I have never dared to.",
  "prog": "Ask Elder Tamsa whether she has seen Lin's child.",
  "done": "She sings rude songs? ... That is \"The Camel's Behind\". It has fourteen verses, and I taught it to her. Her grandmother did not speak to me for a month! She is in there, Warden. She is in that lamp, and she is SINGING at him!",
  "area": {
   "near": "tamsa",
   "r": 14
  }
 },
 {
  "id": "an_4",
  "name": "Everybody Shout",
  "giver": "osric",
  "req": [
   "an_3"
  ],
  "lv": 39,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "use",
    "what": "an_4_0",
    "n": 4,
    "label": "Signal banners raised"
   },
   {
    "t": "kill",
    "m": "sleeper",
    "n": 5,
    "label": "Dustwrapped Sleepers put back to rest"
   },
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "Is it time? Good! I have forty camels, a hundred cups of tea and one word, and I've been saving it. Put up those banners, Warden, and then stand to one side of the gate and cover your ears. When I was young, I once called a camel back from another COUNTRY."
   }
  ],
  "nodes": [
   {
    "what": "an_4_0",
    "kind": "banner",
    "act": "Raise",
    "x": -66,
    "z": 430.64,
    "r": 4.545,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -66,
   "z": 430.64,
   "r": 6.363
  },
  "offer": "There are a hundred and four sleepwalkers in front of that temple, and they're our own people. We can't fight them. So we're going to shout. Every town has sent somebody who has a name to call, and when the walkers hear their own names, they'll wake up. Raise the banners, so that everyone knows where to stand. Put those Dustwrapped Sleepers down before they get in the way. Then go and tell Oren. He'll be the loudest.",
  "prog": "Raise the banners around the temple, put the Dustwrapped Sleepers to rest, then tell Oren Saltwhistle in Dunehold.",
  "done": "I've been in eleven battles, Warden, and I never heard a noise like that. Four hundred people were shouting different names at a wall. Then a girl walked out with a shovel in her hand, blinking, and she said, \"Father, you're EMBARRASSING me.\" And after her, they all came."
 },
 {
  "id": "an_5",
  "name": "The Light That Sang",
  "giver": "lin",
  "req": [
   "an_4"
  ],
  "lv": 39,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "kill",
    "m": "solenne",
    "n": 1,
    "label": "High Priest Solenne defeated"
   },
   {
    "t": "use",
    "what": "an_5_1",
    "n": 1,
    "label": "The singing lamp opened"
   }
  ],
  "nodes": [
   {
    "what": "an_5_1",
    "kind": "coldlamp",
    "act": "Open",
    "x": -66,
    "z": 430.64,
    "r": 4.545,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -66,
   "z": 430.64,
   "r": 6.363
  },
  "offer": "All hundred and four are free. But Solenne is still up there with his little sun, and he has my daughter's lamp beside him. I am going to stand at the bottom of the stairs and sing verse nine as loudly as I can. It is the worst one, and he hates it. While he is busy hating it, you go up and stop him. Then open her lamp, Warden. I do not trust my hands to do it.",
  "prog": "Defeat High Priest Solenne on the high floor of the Sunken Temple, and open the singing lamp.",
  "done": "Shh. She has gone to sleep on my knee. I know that it is only a light. I do know that. But she is warm, and she is heavy, the way they are when they have really gone. Mina. Her name is Mina. Will you listen to that? My daughter SNORES."
 },
 {
  "id": "an_6",
  "name": "What Solenne Woke",
  "giver": "osric",
  "to": "tamsa",
  "req": [
   "an_5"
  ],
  "lv": 39,
  "tale": "Anything but Why",
  "obj": [
   {
    "t": "talk",
    "who": "lin",
    "n": 1,
    "label": "Speak with Lin Asharra",
    "say": "Solenne was afraid of the dark, you know. That is all it ever was. He was a frightened boy, and his teacher could not bear to tell him that the dark comes for everybody. Go to Tamsa, Warden. The sun he was building did not go out. It went down, under the glass."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "It ought to be over, but the ground hasn't stopped shaking since. Solenne's sun was made of thousands of stolen names, and it's sunk down into the crater. That's where the last Old Hunger was asleep. I say \"was\". Speak with Lin, who saw it go down. Then go to Elder Tamsa by the crater. There's a man with her, holding an umbrella. She says he's expected.",
  "prog": "Speak with Lin Asharra, then go to Elder Tamsa near the crater.",
  "done": "He is awake, Warden. Ashmaw. I have dreamed of this day for forty years, and in the dream I am always wearing a better shawl. Sit down and have some water. The gentleman here has something to ask you. I believe that he would like, this once, to do it properly.",
  "item": {
   "n": "Mantle of the Ninth Verse",
   "k": "a",
   "r": 4,
   "l": 39,
   "h": 395
  },
  "area": {
   "near": "lin",
   "r": 14
  }
 },
 {
  "id": "ls_1",
  "name": "The Last Lampwright",
  "giver": "quenn",
  "req": [
   "an_6",
   "gw_7",
   "nl_end"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "talk",
    "who": "tamsa",
    "n": 1,
    "label": "Speak with Elder Tamsa",
    "say": "He means to give his own name to the crater. It is a very old name, and it would hold Ashmaw for a while. Nobody would even remember that he did it. He thinks that this is a kindness! I have told him that he is an idiot. I am an oracle, I am allowed. Tell him that he is not going to do it alone, and not hungry either. I said that he must eat something."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "No.",
    "I beg your pardon? ... Nobody has ever said that before. I normally leave a card."
   ],
   [
    "There's another way.",
    "There was once. I was sweeping."
   ],
   [
    "Are you Dawnward or Duskward?",
    "I was asked that at the abbey. I said that I was the one with the broom."
   ]
  ],
  "offer": "Hello, Warden. I am glad that it is you. You opened the old lantern, and nobody will ever have to give a name to a road again. I saw it from here, and I took off my hat. But Ashmaw is awake under that glass, and only a great light will quiet him. I have one lantern left. I made it for myself. I have been forgetting to die for three hundred years, so I thought that I might be useful at last. All I ask is that somebody looks after Lark's song. Would you ask the Elder whether tonight is convenient?",
  "prog": "Speak with Elder Tamsa about what Alder means to do.",
  "done": "She said that I am an idiot? Yes, that does seem to be the general opinion. But it takes a great light to quiet him, Warden. If it is not to be my name, then whose would it be? I will not have it be anybody's. Not ever again. Not one more.",
  "area": {
   "near": "tamsa",
   "r": 14
  }
 },
 {
  "id": "ls_2",
  "name": "Everybody's",
  "giver": "tamsa",
  "req": [
   "ls_1"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "talk",
    "who": "hedda",
    "n": 1,
    "label": "Speak with Hedda Brightwater",
    "say": "He doesn't need one name. He needs everyone's! Of course! Tell your tall friend that room four is his whenever he wants it, and that I use PLENTY of pepper. Now take this. It's the whole guest book, a hundred and fifty years of it, and I've written something true next to every name. Well, nearly true. One of them owed me money."
   },
   {
    "t": "talk",
    "who": "wenna",
    "n": 1,
    "label": "Speak with Old Wenna",
    "say": "Stories? I have sixty years of them, and I've only used up four. Give him this. It's the duck. No, the first one, the one like a potato. Tell that man that he may BORROW it."
   },
   {
    "t": "talk",
    "who": "greta",
    "n": 1,
    "label": "Speak with Greta Hollin",
    "say": "From the lodge. All forty-one of us wrote on the back of a playing card. Ulla's is the joker. It says, \"Deal me in.\" I didn't write that, Warden. Nobody here did."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "When you burn a name, it wears out. When you tell a name, it does not. So how large a light could we make if the whole world told theirs, all at one time? For forty years I dreamed of a great light in that crater, and I always thought that it was a fire. It is not a fire, Warden. It is a party! Go back up the road to where all this began, and ask people for their stories.",
  "prog": "Go back up the road. Collect stories from Hedda in Wayrest, Old Wenna in the fen, and Greta in Frostwatch.",
  "done": "A guest book, a wooden potato and forty-one playing cards. That is a very good start. He is holding the duck, Warden. He has been holding it for quite a while. I would leave him be.",
  "area": {
   "near": "hedda",
   "r": 14
  }
 },
 {
  "id": "ls_3",
  "name": "The Long Way Round",
  "giver": "tamsa",
  "to": "quenn",
  "req": [
   "ls_2"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "talk",
    "who": "hesk",
    "n": 1,
    "label": "Speak with Mother Hesk",
    "say": "Ylva and I wrote ours together, so half of it is crossed out. She put \"Hesk was always loud\", and I wrote \"WAS NOT\". And here's a red bootlace. If your lampwright doesn't believe that a name can stay, tell him to come and listen to the ice."
   },
   {
    "t": "talk",
    "who": "orvel",
    "n": 1,
    "label": "Speak with Abbot Orvel",
    "say": "Here are sixty-one tokens. My brothers have asked me to add mine as well. And this is for him. It's a biscuit. He'll know what it means. I made it myself, and that's part of what it means."
   },
   {
    "t": "talk",
    "who": "saffa",
    "n": 1,
    "label": "Speak with Captain Saffa Dunmore",
    "say": "A hundred and four people were lost, and a hundred and four came home. Every one of them has signed their name here themselves, nice and large. One of the camels has as well. I didn't ask. Oren was watching."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "There are more stories to come: Mother Hesk and her friend, that dear abbot, and the Captain at Dunehold. I know that it is a very long way, Warden. But I have waited for forty years, and he has waited for three hundred. Ashmaw can wait until Thursday. I will speak to him sternly.",
  "prog": "Collect stories from Mother Hesk in Kettlehearth, Abbot Orvel at the abbey, and Captain Saffa in Dunehold.",
  "done": "All these people. I put out their lights, Warden, and they have sent me... is this a BISCUIT? I do not know what to do with my hands. I have thanked three hundred lamps. I do not believe that anyone has ever thanked me back.",
  "area": {
   "near": "hesk",
   "r": 14
  }
 },
 {
  "id": "ls_4",
  "name": "One Lantern, Large",
  "giver": "quenn",
  "req": [
   "ls_3"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "collect",
    "what": "ls_4_0",
    "n": 6,
    "label": "Clear crater glass gathered"
   },
   {
    "t": "kill",
    "m": "glassling",
    "n": 6,
    "label": "Glassborn Shardlings broken"
   }
  ],
  "nodes": [
   {
    "what": "ls_4_0",
    "kind": "ore",
    "act": "Break off",
    "x": 34,
    "z": 437.91,
    "r": 7.792,
    "n": 6,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 34,
   "z": 437.91,
   "r": 10.909
  },
  "offer": "All those stories will not fit into the lantern that I made. I am going to need a much bigger one! Forgive me, I am shouting. I have not built anything for such a long time, and I had forgotten that it is fun. I need glass from the crater, the clear sort. Mind the shardlings. I still have the hammer that I took from a smith in Northgate. It is her smallest one, and I am afraid that I have grown attached to it.",
  "prog": "Break clear glass out of the crater and defeat the Glassborn Shardlings.",
  "done": "Look at it. It is crooked. My master would have made me start again. But do you know what Lark used to say about my work? \"It leans, but it means it.\" ... I had forgotten that, Warden. I lost it years ago, and it has just come back."
 },
 {
  "id": "ls_5",
  "name": "It Leans, but It Means It",
  "giver": "quenn",
  "to": "tamsa",
  "req": [
   "ls_4"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "use",
    "what": "ls_5_0",
    "n": 1,
    "label": "The great lantern set in the crater"
   },
   {
    "t": "kill",
    "m": "tyrant",
    "n": 1,
    "label": "Ashmaw, the Dune Tyrant quieted"
   }
  ],
  "nodes": [
   {
    "what": "ls_5_0",
    "kind": "coldlamp",
    "act": "Set down",
    "x": 34,
    "z": 437.91,
    "r": 7.792,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 34,
   "z": 437.91,
   "r": 10.909
  },
  "offer": "People once sat with the fifth brother and told him his name, until he stopped being hungry. I would like to try that with Ashmaw. But he is not going to sit still for it, and I am told that you are rather good at that part. Set the lantern down in the middle of the glass. Then wear him out, Warden, and I will do the reading. I am told that I have a nice voice. It was mostly lamps who said so.",
  "prog": "Set the great lantern in the middle of the Glass Crater and wear Ashmaw out.",
  "done": "Did you hear it? He read for eleven hours: the guest book, the cards, all of the names. When he came to the rude song, the whole crater joined in. And Ashmaw put his great head down on the glass and sighed, like a dog by a fire. He is only sleeping. It was never hunger at all, Warden. Nobody had ever told him good night."
 },
 {
  "id": "ls_6",
  "name": "The Skipping Song",
  "giver": "tamsa",
  "to": "maren",
  "req": [
   "ls_5"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "talk",
    "who": "quenn",
    "n": 1,
    "label": "Speak with Alder Quenn",
    "say": "I should like to go home, but I find that I am rather nervous. Would you go on ahead and tell them that I am coming? I will be slow. I have promised to stop at a number of places, and apologise, and be fed. And there is a stone for her now, you say? Somebody wrote her name on it, in their own handwriting? Oh. Oh, that is very good."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "It is finished. Go and speak with him, and then go home to your Hollowmere. Tell your Elder that every lantern on every road is burning tonight, and that there is nobody inside them who does not want to be there. And you had better warn her that he is coming. She will want to put on a hat.",
  "prog": "Speak with Alder Quenn, then bring the news to Elder Maren in Hollowmere.",
  "done": "I saw it, Warden. They were bright before. Tonight they were WARM. Every lantern in the land, all at the same moment, and the whole valley began to hum. I put the hat on. I took it off again. What do you SAY to him? ... I suppose that you say thank you. I have some very nice paper.",
  "area": {
   "near": "quenn",
   "r": 14
  }
 },
 {
  "id": "ls_7",
  "name": "With Thanks, Again",
  "giver": "maren",
  "to": "pip",
  "req": [
   "ls_6"
  ],
  "lv": 40,
  "tale": "Light, Stay",
  "obj": [
   {
    "t": "talk",
    "who": "vesper",
    "n": 1,
    "label": "Speak with Vesper Venn",
    "say": "I said sorry to them, and he said thank you to them. We've been comparing notes. He showed me his gloves, I showed him my candle, and neither of us would go through the door first. My sister had to push us."
   },
   {
    "t": "talk",
    "who": "aldreth",
    "n": 1,
    "label": "Speak with Aldreth Venn",
    "say": "He asked me what my daughter's name was. Not how it happened. Not who was to blame. Only her name. So I said it, out loud, by a light. Linnet. And I will tell you a thing, Warden: the lamp by the gate leaned over. It leaned over to LISTEN."
   },
   {
    "t": "use",
    "what": "ls_7_2",
    "n": 1,
    "label": "The lantern by the gate lit together"
   },
   {
    "t": "collect",
    "what": "ls_7_3",
    "n": 1,
    "label": "The last card picked up"
   }
  ],
  "nodes": [
   {
    "what": "ls_7_2",
    "kind": "post",
    "act": "Light",
    "x": 0,
    "z": 0,
    "r": 5,
    "n": 1,
    "once": true,
    "near": "maren",
    "dx": 4,
    "dz": 3
   },
   {
    "what": "ls_7_3",
    "kind": "paper",
    "act": "Pick up",
    "x": 0,
    "z": 0,
    "r": 5,
    "n": 1,
    "once": true,
    "near": "maren",
    "dx": 6.4,
    "dz": 3
   }
  ],
  "asks": [],
  "area": {
   "x": 0,
   "z": 0,
   "r": 28,
   "near": "maren"
  },
  "offer": "He has been standing in front of her stone for an hour. Pip took him a cheese sandwich, and then stood there with him, and neither one of them has said anything at all. Light the old lantern by the gate, Warden. Not to hold anything back. Only because it's getting dark, and people are on their way home. I think there's a card on the step. It has your name on it. And do have a word with those two with the lanterns. They've been standing in my doorway for ten minutes, being polite.",
  "prog": "Light the lantern in Hollowmere and pick up the card. Then speak with Vesper and Aldreth by Maren's house.",
  "done": "\"Warden. With thanks. You asked.\" That is all it says? It does have a lovely margin. ... He's staying, you know. He's going to help me with the posts. He starts tomorrow, and he has already ironed his gloves. Listen, though. Can you hear that? She has found her shoes.",
  "item": {
   "n": "The Last Thank-You Card",
   "k": "c",
   "r": 4,
   "l": 40,
   "cr": 39,
   "rg": 36
  }
 },
 {
  "id": "sr_1",
  "name": "The Goose Is Loose",
  "giver": "wenna",
  "req": [
   "toads"
  ],
  "lv": 12,
  "tale": "Sir Reginald",
  "obj": [
   {
    "t": "collect",
    "what": "sr_1_0",
    "n": 5,
    "label": "Goose feathers followed"
   },
   {
    "t": "kill",
    "m": "toad",
    "n": 5,
    "label": "Fenbelly Toads in a bad mood calmed"
   }
  ],
  "nodes": [
   {
    "what": "sr_1_0",
    "kind": "feather",
    "act": "Follow",
    "x": -140,
    "z": 5.18,
    "r": 9.091,
    "n": 5,
    "once": true
   }
  ],
  "asks": [
   [
    "What does he know?",
    "He was there for the business with the soup. We don't talk about it."
   ]
  ],
  "area": {
   "x": -140,
   "z": 5.18,
   "r": 12.727
  },
  "offer": "My goose has run away. He's a big one called Reginald, and he bites. He bit the carter, he bit the carter's horse, and on Tuesday he bit a tree. I don't want him back because I'm fond of him. I want him back because he knows things about me. He drops feathers when he's cross, so follow the feathers through the fen. If the toads look upset, you're getting warm.",
  "prog": "Follow the goose feathers through the fen.",
  "done": "Five feathers, and every toad in the fen is hiding. That's my boy. But he isn't in the swamp any more, is he? One of those toads told me he was heading for the quarry road. Don't look at me like that. It was a very short conversation."
 },
 {
  "id": "sr_2",
  "name": "A Goose of Means",
  "giver": "wenna",
  "to": "pike",
  "req": [
   "sr_1"
  ],
  "lv": 13,
  "tale": "Sir Reginald",
  "obj": [
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "A goose? Yes, he walked in here on Monday, looked at my survey, and honked at line seven. So I checked line seven, and it was wrong, Warden. I've offered him a job."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "He'll have gone to Rustbottom Quarry. He likes stones. He swallows them, because it's good for his digestion. Ask the surveyor whether she has seen him, and then the foreman, that shouty one with the beard. And be polite about my goose. Whatever they tell you he has done, he had a reason.",
  "prog": "Ask Lise Coppervein about the goose, then Foreman Pike.",
  "done": "That bird is the best foreman I've ever had! He bit the lads out of bed, and they were on time for the first time in eleven years! Then the bandits came for the payroll, and he chased off four of them. FOUR, Warden! One of them went up a tree! I gave him a medal. He ate it.",
  "area": {
   "near": "lise",
   "r": 14
  }
 },
 {
  "id": "sr_3",
  "name": "Bravery in the Field",
  "giver": "pike",
  "req": [
   "sr_2"
  ],
  "lv": 13,
  "tale": "Sir Reginald",
  "obj": [
   {
    "t": "loot",
    "m": "bandit",
    "item": "Piece of bandit trouser",
    "n": 3,
    "ch": 0.6,
    "label": "Pieces of bandit trouser"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "That goose saved our payroll, and there ought to be a record of it! The lads want something to hang on the wall. They say he bit a piece out of every bandit's trousers, and that there isn't a whole pair left in the Coppercut camp. Get me some of those pieces for the display. Then we'll know what sort of a goose we're dealing with.",
  "prog": "Collect proof of the goose's bravery from the Coppercut bandits.",
  "done": "Look at that. He's gone clean through the seat, every time. That isn't anger. That's TECHNIQUE. He left yesterday with his neck held high, down toward Hollowmere. I shook his wing. I've never shaken my own son's hand. ... I'm going to write to my son.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "sr_4",
  "name": "Arise",
  "giver": "pike",
  "to": "maren",
  "req": [
   "sr_3"
  ],
  "lv": 14,
  "tale": "Sir Reginald",
  "obj": [
   {
    "t": "talk",
    "who": "pip",
    "n": 1,
    "label": "Speak with Pip Wickhollow",
    "say": "He's at the well, and there's a queue to see him! He bit me, and I said thank you! I don't know why, Warden! It just seemed like the right thing to say. He has such a presence!"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The goose has gone to Hollowmere, and I want them to treat him right. Take a word of recommendation from me to Elder Maren. Tell her that he's brave, he's punctual, and he shouldn't be stroked. And see how he's getting on. Ask that lamplighter boy. He's always hanging about near the well.",
  "prog": "Ask Pip about the goose, then speak with Elder Maren.",
  "done": "I went out to complain about the noise, and he looked at me, Warden. I've met two kings, and neither of them ever looked at me like that. The next thing I knew, I had a sword in my hand and I was saying, \"Arise, Sir Reginald.\" I don't even know how to knight people. But he arose.",
  "area": {
   "near": "pip",
   "r": 14
  }
 },
 {
  "id": "sr_5",
  "name": "Bring Him Home, Please",
  "giver": "maren",
  "to": "wenna",
  "req": [
   "sr_4"
  ],
  "lv": 14,
  "tale": "Sir Reginald",
  "obj": [
   {
    "t": "collect",
    "what": "sr_5_0",
    "n": 5,
    "label": "Bunches of bribery watercress gathered"
   },
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "He wanted armour! He stood on my anvil and wouldn't get down until I'd measured him. Do you have any idea how hard it is to make a breastplate for something that's all breast? I've done him a helmet as well. It's quite good, actually. He looks like a very cross teapot. Take him home, I beg you."
   }
  ],
  "nodes": [
   {
    "what": "sr_5_0",
    "kind": "goldherb",
    "act": "Gather",
    "x": -18.29,
    "z": 44.86,
    "r": 12.245,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -18.29,
   "z": 44.86,
   "r": 17.143
  },
  "offer": "That goose has been here for two days, and he's taken over the well, the green and my chair. He holds court. Yesterday he sentenced Tobbin to a bath. Nobody dares to tell him no, because he's a knight now, and that's my own fault. Wenna says that he'll follow anyone who has watercress. Pick some, collect his things from Tobbin, and take him home before he raises an army.",
  "prog": "Gather watercress around Hollowmere, collect the goose's armour from Tobbin, and tell Wenna that he is coming home.",
  "done": "There you are, you wicked old pillow. So you're a knight now, are you? Well, Sir Reginald, your supper is in the bucket, where it always is. ... He bit me. Ha! He bit me just the way he used to! Oh, I did miss you. Don't tell him that, Warden. ... He heard me. Now he'll be impossible.",
  "item": {
   "n": "Order of the Goose",
   "k": "c",
   "r": 3,
   "l": 14,
   "cr": 12,
   "rg": 8
  }
 },
 {
  "id": "st_1",
  "name": "Second Best",
  "giver": "hedda",
  "req": [
   "venison"
  ],
  "lv": 10,
  "tale": "The Stew War",
  "obj": [
   {
    "t": "talk",
    "who": "perrin",
    "n": 1,
    "label": "Speak with Perrin Wain",
    "say": "Greta's stew, up at the lodge? Ah. Well. It's very warm, and there's plenty of it. And I've had three bowls on every single visit since I was a boy. No! I mean two! I mean, yours is better, Hedda! Is she listening? Is she behind me?"
   }
  ],
  "nodes": [],
  "asks": [
   [
    "What's wrong with turnip?",
    "Get out. ... No, come back, I need you. But think about what you said."
   ]
  ],
  "offer": "A guest left a note in my inn. It says, \"Best stew I have had this side of Frostwatch.\" This side of Frostwatch, Warden! That means there's a better one in Frostwatch, and that means Greta Hollin. That woman puts turnip in it! I want to know if it's true. Ask Perrin Wain. He eats at every inn between here and the ice, and he's a terrible liar.",
  "prog": "Ask Perrin Wain about the stew at Frostwatch Lodge.",
  "done": "He eats three bowls of hers? He had two bowls of mine and told me that he was full! Very well. This is war, Warden. I don't mean the kind with swords. I mean the serious kind.",
  "area": {
   "near": "perrin",
   "r": 14
  }
 },
 {
  "id": "st_2",
  "name": "The Secret Weapon",
  "giver": "hedda",
  "req": [
   "st_1"
  ],
  "lv": 11,
  "tale": "The Stew War",
  "obj": [
   {
    "t": "loot",
    "m": "stag",
    "item": "Prime cut of venison",
    "n": 4,
    "ch": 0.6,
    "label": "Prime cuts of venison"
   },
   {
    "t": "collect",
    "what": "st_2_1",
    "n": 5,
    "label": "Bunches of wild thyme"
   }
  ],
  "nodes": [
   {
    "what": "st_2_1",
    "kind": "goldherb",
    "act": "Pick",
    "x": 20,
    "z": 125.18,
    "r": 11.688,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 20,
   "z": 125.18,
   "r": 16.363
  },
  "offer": "I'm going to make a better stew than Greta Hollin. I need the best venison on the downs, and the wild thyme that grows under the hawthorns. Don't pick it by the road, because the sheep have been at it. I only made this stew once before. My husband took one mouthful and wrote me a sonnet. He made barrels for a living, Warden. He couldn't even spell sonnet.",
  "prog": "Take prime venison from the Goldhorn stags, and pick wild thyme on the downs.",
  "done": "Smell that. Don't dip your finger in it. Do NOT... Well? You've gone very quiet. Are those tears? Good. It's ready, then. Seal the pot. It's going north."
 },
 {
  "id": "st_3",
  "name": "A Declaration of Stew",
  "giver": "hedda",
  "to": "greta",
  "req": [
   "st_2"
  ],
  "lv": 15,
  "tale": "The Stew War",
  "obj": [
   {
    "t": "kill",
    "m": "snowfox",
    "n": 5,
    "label": "Drift Foxes that smelled the stew driven off"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Take this pot up to Frostwatch and put it down in front of Greta Hollin. Then say exactly this: \"Hedda Brightwater sends her regards.\" After that, take one step back. Every drift fox in the north will smell it, so keep the lid on and your sword out. And don't eat any of it on the way. I'll know, because you'll look happy.",
  "prog": "Carry Hedda's stew to Greta Hollin in Frostwatch. Every fox in the north will smell it.",
  "done": "She sends her regards, does she? ... Fetch me a spoon. ... Hm. Hmm. That's thyme from under a hawthorn. This is the most beautiful thing I've ever put in my mouth, and I'm going to destroy her.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "st_4",
  "name": "The Turnip Replies",
  "giver": "greta",
  "req": [
   "st_3"
  ],
  "lv": 16,
  "tale": "The Stew War",
  "obj": [
   {
    "t": "collect",
    "what": "st_4_0",
    "n": 6,
    "label": "Frost turnips dug up"
   },
   {
    "t": "loot",
    "m": "elk",
    "item": "Elk shank",
    "n": 3,
    "ch": 0.6,
    "label": "Elk shanks"
   }
  ],
  "nodes": [
   {
    "what": "st_4_0",
    "kind": "mound",
    "act": "Dig up",
    "x": -16.03,
    "z": -145.99,
    "r": 3.886,
    "n": 6,
    "once": true
   }
  ],
  "asks": [
   [
    "Is it really worth all this?",
    "Warden, there are two things that keep people alive through the dark. One of them is stew. The other one is having somebody to be better than."
   ]
  ],
  "area": {
   "x": -16.03,
   "z": -145.99,
   "r": 5.44
  },
  "offer": "She thinks turnip is only there to fill you up! That's because she's never met a proper one. Southern turnips are fat, lazy things. A frost turnip has suffered. Put it in with elk shank, leave it for nine hours, and it gives up all of its secrets. I'm going to send Hedda Brightwater an answer that she won't forget. Fetch me the turnips and the elk, and then stand well back from the pot.",
  "prog": "Dig frost turnips on the slopes near Frostwatch, and get shanks from the Rimehorn elk.",
  "done": "It's had its nine hours. Halvard only smelled the lid, and he has proposed to me. He's married! His wife is sitting right there, and she says that she understands! Now all I need is somebody who'll tell Hedda the truth."
 },
 {
  "id": "st_5",
  "name": "The Judgement of Oskar Wain",
  "giver": "greta",
  "to": "hedda",
  "req": [
   "st_4"
  ],
  "lv": 17,
  "tale": "The Stew War",
  "obj": [
   {
    "t": "talk",
    "who": "oskar",
    "n": 1,
    "label": "Speak with Oskar Wain",
    "say": "I've tried hers, and I've tried the other one. Then I tried both of them again, to be fair. Don't make me choose, Warden! I have to eat at both of those inns! ... All right. I'll tell you. I spilled one bowl into the other. It was an accident, I swear. And I've seen the face of heaven."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "We need a judge, and there's only one honest judge in this country. That's Oskar Wain, because he has no manners at all. I've given him a bowl of hers and a bowl of mine. Get his verdict, take it to Hedda in Wayrest, and tell her that I send my regards. Use the same face that she told you to use on me.",
  "prog": "Get the verdict from Oskar Wain, then take it to Hedda in Wayrest.",
  "done": "He mixed them? He... Give me that. ... Oh. Oh! The turnip holds up the thyme. It's like two people singing. Damn that woman. Get me some paper. \"Dear Greta. We should talk. Bring turnips. Hedda. P.S. My name goes first on the menu.\"",
  "item": {
   "n": "Stew-Proof Apron of Peace",
   "k": "a",
   "r": 4,
   "l": 17,
   "h": 189
  },
  "area": {
   "near": "oskar",
   "r": 14
  }
 },
 {
  "id": "wr_1",
  "name": "Whose Is It?",
  "giver": "jory",
  "req": [
   "cartstock"
  ],
  "lv": 10,
  "tale": "The Wains and the Ring",
  "obj": [
   {
    "t": "talk",
    "who": "perrin",
    "n": 1,
    "label": "Speak with Perrin Wain",
    "say": "The ring is mine! Great-aunt Philippa promised it to me by that pond, on my sixth birthday. She said, \"You can have it when I'm dead, you greedy little boy.\" I have it in writing. I mean, I wrote it down."
   }
  ],
  "nodes": [],
  "asks": [
   [
    "What does the ring look like?",
    "It's the ugliest thing you ever saw. That's what makes it valuable. Nobody would copy it."
   ]
  ],
  "offer": "My Great-aunt Philippa drove the first cart from here to the ice, before there was even a road. When she died, her ring was gone, and each of us Wains thought that another one had taken it. There are seven of us, and we haven't sat at one table for nine years. I want to find that ring and end this. Would you ask my family for me? Start with Perrin, down in Wayrest. And don't let him sell you anything.",
  "prog": "Ask Perrin Wain in Wayrest about Great-aunt Philippa's ring.",
  "done": "So he claims that she promised it to him by the pond. I remember that pond. He pushed me into it. I notice he didn't mention that. Well, he hasn't got the ring, or he'd have tried to sell it to you. That's one Wain, and there are five more to go.",
  "area": {
   "near": "perrin",
   "r": 14
  }
 },
 {
  "id": "wr_2",
  "name": "North Wains",
  "giver": "oskar",
  "to": "gunnar",
  "req": [
   "wr_1"
  ],
  "lv": 16,
  "tale": "The Wains and the Ring",
  "obj": [
   {
    "t": "collect",
    "what": "wr_2_0",
    "n": 3,
    "label": "Lost family trunks searched"
   }
  ],
  "nodes": [
   {
    "what": "wr_2_0",
    "kind": "crate",
    "act": "Search",
    "x": 73.99,
    "z": -145.94,
    "r": 6.696,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 73.99,
   "z": -145.94,
   "r": 9.374
  },
  "offer": "So Jory has got you looking for the ring? I haven't got it, but I know who has. It's Gunnar. After the funeral he borrowed three of Philippa's trunks, and then he told us that he'd \"lost\" them on the Kettlehearth road. The man has twelve dogs that can smell a sausage through a mountain, and he lost three trunks! Find them and look inside. Then ask him to his face.",
  "prog": "Search for the lost trunks on the road to Kettlehearth, then ask Gunnar Wain.",
  "done": "You've found my trunks! And there's nothing in them but hats? Well, she did like a hat. I really did lose them, you know. The dogs wouldn't go anywhere near them. ... Warden, that hat is moving. That hat is a ferret! He's been in there for nine years? What has he been eating? ... Oh, no. The other hats."
 },
 {
  "id": "wr_3",
  "name": "Middle Wain",
  "giver": "elsie",
  "req": [
   "wr_2"
  ],
  "lv": 23,
  "tale": "The Wains and the Ring",
  "obj": [
   {
    "t": "loot",
    "m": "gloomtoad",
    "item": "Ring-shaped lump",
    "n": 1,
    "ch": 0.3,
    "label": "A ring-shaped lump"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Is this about the ring? I had it once! After the funeral I found something big and ugly in Philippa's sewing box, so I knew it was the ring. I wore it for a whole day in my punt. Then I waved to a heron, and I waved a bit too hard. It flew off, and a gloomtoad swallowed it. I never told anybody! You're the first person I've told in nine years, and I feel so much lighter. Would you look for that toad?",
  "prog": "Search the gloomtoads east of Murkholm for a ring.",
  "done": "That isn't the ring. That's a door knob. That's MY door knob! I wore a door knob for a whole day? ... So that's why I've been climbing in through the window! Well, then I never had the ring at all. Try Tamsin, down in the desert. She never says anything, and people do say that it's always the quiet ones.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "wr_4",
  "name": "South Wains",
  "giver": "tamsinw",
  "req": [
   "wr_3"
  ],
  "lv": 31,
  "tale": "The Wains and the Ring",
  "obj": [
   {
    "t": "talk",
    "who": "rafi",
    "n": 1,
    "label": "Speak with Rafi Wain",
    "say": "They sent you to me? Nobody ever asks me anything. I'm the youngest. When they read the will, they made me wait outside with the camels! And that's how I know where the ring is, Warden. It's in a camel's nose. Philippa put it there herself, on Beatrice. I've known for nine years. I was waiting for just one of them to ask."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I don't have the ring. But I think we've all been so busy accusing each other that nobody asked Rafi. He's the youngest. He was only a boy when she died, and we left him outside while we argued. I haven't spoken to him since, and I'm ashamed of it. He lives in Palmwell now. Would you go and ask him? Take him these dates from me, and say that they're from his cousin, who's sorry.",
  "prog": "Travel to Palmwell and ask the youngest Wain, Rafi, about the ring.",
  "done": "It's on the camel? Philippa put it in her camel's nose? Our whole family has been at war for nine years, and it was in Beatrice's nose? I've fed her with this hand, Warden! I just thought that she was a very ugly camel!",
  "area": {
   "near": "rafi",
   "r": 14
  }
 },
 {
  "id": "wr_5",
  "name": "Seven at the Table",
  "giver": "rafi",
  "to": "jory",
  "req": [
   "wr_4"
  ],
  "lv": 32,
  "tale": "The Wains and the Ring",
  "obj": [
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "My Beatrice? You want to take it out of... no. No! It's her best feature! ... I tell you what, I'll ask her. She was Philippa's camel before she was mine, you know. She says that the old girl wanted all seven of you at one table, and she knew you'd never do it unless you had something to fight about. Camels are very wise, Warden. She has also just eaten my hat."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "They'll want to melt that ring down and cut it into seven. I say it stays where it is. Whoever wants to see it has to come here, all of them on the same day, and somebody has to sit next to me. Beatrice belongs to Oren in Dunehold now, so ask him whether he minds. Then go and tell Jory. Tell him that this time I'm not waiting outside.",
  "prog": "Ask Oren Saltwhistle about his camel, then tell Jory Wain in Hollowmere.",
  "done": "It was in a camel's nose for nine years. ... Do you know what Philippa used to say? \"It isn't the cart that gets you home. It's whoever is cross that you're late.\" We're all going down on the first of the month, all seven of us. Perrin is bringing a cake, and I'm going to push him into the oasis.",
  "item": {
   "n": "Great-Aunt Philippa's Second-Ugliest Ring",
   "k": "c",
   "r": 4,
   "l": 32,
   "cr": 31,
   "rg": 28
  },
  "area": {
   "near": "oren",
   "r": 14
  }
 },
 {
  "id": "tc_1",
  "name": "The Accused",
  "giver": "odo",
  "req": [
   "xwb_5",
   "xwa_5"
  ],
  "lv": 13,
  "tale": "The People Against Thirty Cheeses",
  "obj": [
   {
    "t": "talk",
    "who": "mags",
    "n": 1,
    "label": "Speak with Mags Tallowby",
    "say": "Oh, he wants a trial? Lovely! I'll do the prosecuting. I have a hat for it. Thirty cheeses were stolen, Warden, and I've looked at what was left of every one. Twenty-nine of them have rat teeth marks. But one was cut with a knife. It was done neatly, along the rind, by somebody who knew what they were doing. We have a traitor in the camp. A traitor with a cracker."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "You got our cheese back from the rats, but one wheel is still missing. Foreman Pike wants somebody punished for it. I don't think the rats took that last one, and I believe in a fair trial. I also believe that if we don't find the thief soon, he'll blame me, because I once called his brie \"cheeky\". Would you ask Mags about it? She did the counting.",
  "prog": "Ask Mags Tallowby about the missing cheese.",
  "done": "It was cut with a knife? Then it was one of our own. I'll have to sit down. I've eaten lunch with these men, Warden. And one of them brought his own cheese every single day, and he said that it came from \"an aunt\". Now, who was that?",
  "area": {
   "near": "mags",
   "r": 14
  }
 },
 {
  "id": "tc_2",
  "name": "Evidence",
  "giver": "mags",
  "req": [
   "tc_1"
  ],
  "lv": 13,
  "tale": "The People Against Thirty Cheeses",
  "obj": [
   {
    "t": "collect",
    "what": "tc_2_0",
    "n": 5,
    "label": "Crumb samples collected"
   },
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "Where was I on the night of the cheese? I was measuring. Where am I ever? But I do have a drawing of the larder door, with all of the footprints on it. I do one every night, for pleasure. Do you see these? They're large and heavy, and the left boot squeaks. I have it down as a B flat."
   }
  ],
  "nodes": [
   {
    "what": "tc_2_0",
    "kind": "crumbs",
    "act": "Collect",
    "x": 121.43,
    "z": 36.86,
    "r": 5.714,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 121.43,
   "z": 36.86,
   "r": 8
  },
  "offer": "We can't have a trial without evidence. Somebody ate that cheese in this camp, and nobody can eat a whole wheel without dropping crumbs. Collect some for me, and keep them in separate bags. We aren't savages. Then question the surveyor. She notices everything. She once told me that my left eyebrow was three hairs ahead.",
  "prog": "Collect crumbs around Pike's Camp, then question Lise Coppervein.",
  "done": "So he's a big man with a squeaky left boot, and he knows his way round a rind. ... Oh. Oh, no. Oh, that is WONDERFUL. Warden, put on your serious face. I'm going to need the bigger hat."
 },
 {
  "id": "tc_3",
  "name": "The Verdict",
  "giver": "mags",
  "to": "pike",
  "req": [
   "tc_2"
  ],
  "lv": 14,
  "tale": "The People Against Thirty Cheeses",
  "obj": [
   {
    "t": "talk",
    "who": "odo",
    "n": 1,
    "label": "Speak with Odo Brisk",
    "say": "I've got to say it, haven't I? I'm the judge. We drew lots. All right. Ahem. This court has heard the boot, and this court has smelled the crumbs. This court finds that the thief is... is... I can't do it, Warden. It's the Foreman! He pays my wages! You tell him. Tell him the court is very sorry, and the court has a family."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "We know who did it, and the whole camp has voted. Odo is the judge, so he'll tell you the verdict. Then somebody has to take it to Foreman Pike. That's you, Warden. Don't worry, we'll be right behind you. We'll be right behind you and behind that wall.",
  "prog": "Hear the verdict from Odo Brisk, then deliver it to Foreman Pike.",
  "done": "... It was a very long night. I was only going to have a slice. Then it wasn't a wheel any more, it was a sort of crescent, and I thought, \"They'll notice a crescent.\" So I destroyed the evidence. It took an HOUR. And then I blamed the RATS, Warden! I went to WAR! ... How long do I get?",
  "area": {
   "near": "odo",
   "r": 14
  }
 },
 {
  "id": "tc_4",
  "name": "Community Service",
  "giver": "pike",
  "req": [
   "tc_3"
  ],
  "lv": 14,
  "tale": "The People Against Thirty Cheeses",
  "obj": [
   {
    "t": "collect",
    "what": "tc_4_0",
    "n": 5,
    "label": "Wheels of cheese hauled in"
   },
   {
    "t": "kill",
    "m": "bandit",
    "n": 5,
    "label": "Coppercut Bandits kept off the feast"
   }
  ],
  "nodes": [
   {
    "what": "tc_4_0",
    "kind": "cheese",
    "act": "Haul in",
    "x": 121.43,
    "z": 36.86,
    "r": 5.714,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 121.43,
   "z": 36.86,
   "r": 8
  },
  "offer": "The court has sentenced me to buy cheese for the whole camp for a year. I also have to say sorry to every wheel. It's hard, but it's fair. The first cart has tipped over by the gate, so help me carry the cheese in. And the bandits have smelled it, all the way over in their hideout! Somebody had better explain to them that this is a legal matter, and that they aren't invited.",
  "prog": "Haul in the cheese around Pike's Camp, and keep the Coppercut Bandits from joining the party.",
  "done": "That was the best night this camp ever had. Odo made a speech, and Mags wore all of the hats. They drank to me, Warden. \"To the Crescent!\" I've been a foreman for twenty years, and I shouted every day so that they'd respect me. I ate one cheese, and now they LIKE me. I don't know what to do with that.",
  "item": {
   "n": "The Defendant's Good Waistcoat",
   "k": "a",
   "r": 3,
   "l": 14,
   "h": 153
  }
 },
 {
  "id": "gr_1",
  "name": "The One That Keeps Getting Away",
  "giver": "cobb",
  "req": [
   "c_traps"
  ],
  "lv": 22,
  "tale": "Gerald",
  "obj": [
   {
    "t": "collect",
    "what": "gr_1_0",
    "n": 4,
    "label": "Suspiciously empty traps checked"
   }
  ],
  "nodes": [
   {
    "what": "gr_1_0",
    "kind": "trap",
    "act": "Check",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "How do you know it's the same eel?",
    "He has a scar over one eye, and a bad attitude."
   ]
  ],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "I want to talk to you about Gerald. Gerald is an eel. He's as long as this boat, and he's been out of every trap I own. He doesn't just get out, either, Warden. He closes the trap behind him. Last week I found one that had been cleaned! I set four new ones in the pools to the west. Go and see whether he's been in them. And don't say my name out loud over the water. He knows it.",
  "prog": "Check the eel traps in the pools west of Murkholm.",
  "done": "So all four are empty, and all four are shut. And what's that in the last one? It's a carrot. I use carrots for bait, Warden. He ate the bait in the other three, and he's left me one. He's TIPPING me!"
 },
 {
  "id": "gr_2",
  "name": "Professional Help",
  "giver": "cobb",
  "req": [
   "gr_1"
  ],
  "lv": 23,
  "tale": "Gerald",
  "obj": [
   {
    "t": "talk",
    "who": "maudrey",
    "n": 1,
    "label": "Speak with Reeve Maudrey Fen",
    "say": "Do you mean Gerald, Cobb's eel? Warden, everyone in this town knows about Gerald. Last spring a child fell in off the planks, and something long and dark pushed her up against the ladder. Cobb was asleep. We never told him. He has so little, and he does so enjoy being angry. So no, he can't have the net. And ask him this from me: has he thought about what he'd do afterwards?"
   },
   {
    "t": "loot",
    "m": "bogfin",
    "item": "Fat bogfin",
    "n": 4,
    "ch": 0.6,
    "label": "Fat bogfins for bait"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Carrots won't do. He's laughing at my carrots. I need better bait, something with dignity. Get me some fat bogfins. And ask Reeve Maudrey whether I can use the big net, the one we keep for weddings. With that and a good fat fish, he won't stand a chance.",
  "prog": "Get fat bogfins for bait, and ask Reeve Maudrey for the big net.",
  "done": "She said no? And what does she mean, have I thought about what I'd do afterwards? Afterwards I'd have won! Then I'd go home. And I'd have my tea. ... And in the morning I would... I'd get up, and... Give me that bait, Warden.",
  "area": {
   "near": "maudrey",
   "r": 14
  }
 },
 {
  "id": "gr_3",
  "name": "Mano a Eel",
  "giver": "cobb",
  "req": [
   "gr_2"
  ],
  "lv": 24,
  "tale": "Gerald",
  "obj": [
   {
    "t": "kill",
    "m": "gloomtoad",
    "n": 5,
    "label": "Gloomtoads cleared from the duelling pool"
   },
   {
    "t": "use",
    "what": "gr_3_1",
    "n": 1,
    "label": "The deep pool stirred"
   }
  ],
  "nodes": [
   {
    "what": "gr_3_1",
    "kind": "herb",
    "act": "Stir",
    "x": 40,
    "z": -300,
    "r": 5.714,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 40,
   "z": -300,
   "r": 8
  },
  "offer": "It's tonight. Gerald and me, in the deep pool, with my own small net. I've sent him a message. I wrote it on a turnip. You clear out the gloomtoads, so that it's a fair fight. Then stir the water, so that he knows we're there, and stand back. If I don't come home, tell my mother that it was a whale.",
  "prog": "Clear the gloomtoads from the pool east of Murkholm, and stir the water.",
  "done": "I had him. I had the net right over him, Warden, and he looked at me with his one good eye. And I thought, \"You're the reason I've got up in the morning for twenty years.\" So I let him go. I've never felt such a fool. Then he swam round my boat three times. I think he was checking that I was all right."
 },
 {
  "id": "gr_4",
  "name": "Eel Be Seeing You",
  "giver": "cobb",
  "to": "maudrey",
  "req": [
   "gr_3"
  ],
  "lv": 25,
  "tale": "Gerald",
  "obj": [
   {
    "t": "collect",
    "what": "gr_4_0",
    "n": 4,
    "label": "Eel traps pulled up for good"
   },
   {
    "t": "talk",
    "who": "elsie",
    "n": 1,
    "label": "Speak with Elsie Wain",
    "say": "Cobb is retiring? But what will he do for work? ... Boat tours? \"See Gerald, two coppers\"? Oh, that's clever! I'll bring the people in my punt! Can I be the one who says \"look, over there\"? I've always wanted to be the one who says \"look, over there\"!"
   }
  ],
  "nodes": [
   {
    "what": "gr_4_0",
    "kind": "trap",
    "act": "Pull up",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "Pull up my traps, Warden, all of them. I won't have some amateur catch him by accident. People might pay to see an eel like that, so I've been thinking about boat tours. Talk it over with Elsie Wain, because she's got the punt. And tell the Reeve that I know about the little girl. This town talks louder than it thinks it does. Tell her I'm glad that he was there.",
  "prog": "Pull up the eel traps, talk to Elsie Wain, then tell Reeve Maudrey.",
  "done": "So he knew? And he went on hunting that eel all this time? ... You know, I saw Cobb out on the planks this morning, before it was light. He was talking to the water, and he had two cups of tea. I'm going to write it in the town book. \"Gerald. Resident.\"",
  "item": {
   "n": "The Dignified Net-Hook",
   "k": "w",
   "r": 4,
   "l": 25,
   "d": 70
  }
 },
 {
  "id": "yc_1",
  "name": "The Miracle Lamp",
  "giver": "yusel",
  "req": [
   "ds3_2"
  ],
  "lv": 33,
  "tale": "Buyer Beware",
  "obj": [
   {
    "t": "talk",
    "who": "tobi",
    "n": 1,
    "label": "Speak with Tobi Ferrow",
    "say": "The Miracle Fish Lamp? Oh yes, I bought one. It cost me four gold! You put it in the water, and it goes out, and there you are in the dark with the fish. He never said that it finds the fish for you. He just said that it finds them. And it did. It's down there with them right now."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Warden! My best customer! I'm having a small difficulty with returns. I mean that people keep returning, and they're shouting. But my goods are perfectly good goods! Go and ask Tobi. He bought my Miracle Fish Lamp, and I'm sure he's a happy customer. Is he a happy customer? Please find out whether he's a happy customer.",
  "prog": "Ask Tobi Ferrow about the Miracle Fish Lamp.",
  "done": "\"It's down there with them right now.\" You see? He says that it works! ... You're making a face at me. My wife makes that same face. Very well. I may have been a little creative.",
  "area": {
   "near": "tobi",
   "r": 14
  }
 },
 {
  "id": "yc_2",
  "name": "Everything Must Come Back",
  "giver": "yusel",
  "req": [
   "yc_1"
  ],
  "lv": 34,
  "tale": "Buyer Beware",
  "obj": [
   {
    "t": "collect",
    "what": "yc_2_0",
    "n": 5,
    "label": "Faulty goods taken back"
   },
   {
    "t": "kill",
    "m": "kite",
    "n": 4,
    "label": "Carrion Kites wearing merchandise seen off"
   }
  ],
  "nodes": [
   {
    "what": "yc_2_0",
    "kind": "crate",
    "act": "Take back",
    "x": 10.91,
    "z": 348.82,
    "r": 7.143,
    "n": 5,
    "once": true
   }
  ],
  "asks": [
   [
    "You sold invisible rope?",
    "It was very popular. People kept coming back to say that they couldn't find it."
   ]
  ],
  "area": {
   "x": 10.91,
   "z": 348.82,
   "r": 10
  },
  "offer": "I'm going to be honest with you. Don't tell anyone. I sold people rain catchers, in the desert. I sold them \"invisible rope\". And I sold a sun hat that is, if I'm truthful, a window. They threw it all out along the road, and now the kites are wearing it. I want to put this right. Fetch everything back for me, before somebody from the guild sees a bird in one of my hats.",
  "prog": "Gather up Yusel's faulty goods around the oasis, and see off the kites that are wearing them.",
  "done": "The window hat! I'd know it anywhere. You know, on that bird it actually looked quite good. I could sell it as... No. No! Honest Yusel. New Yusel. This is harder than people make it look, Warden."
 },
 {
  "id": "yc_3",
  "name": "Honest Yusel",
  "giver": "yusel",
  "to": "nadira",
  "req": [
   "yc_2"
  ],
  "lv": 35,
  "tale": "Buyer Beware",
  "obj": [
   {
    "t": "talk",
    "who": "mara",
    "n": 1,
    "label": "Speak with Mara Quill",
    "say": "He wants a slogan with no lies in it? Oh, how interesting! \"Yusel's Shop: There Are Things in It.\" That's true. \"You Will Leave With Less Money.\" Also true! What about \"It Is Probably a Bowl\"? I'd go in for that one. I'd want to see."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I need a new sign for my shop. The old one says \"FINEST QUALITY\", and I've decided to live without it. Ask Mara for some good words, but they have to be true. Then ask Nadira if I may hang it up next to the well. She once told me that I could, on the day I sold somebody an honest bowl. Well, Warden, this morning I sold somebody an honest bowl.",
  "prog": "Ask Mara Quill for an honest slogan, then see Nadira.",
  "done": "\"It Is Probably a Bowl.\" I laughed so hard that the well asked me what was wrong! Yes, he can hang it up. ... Do you know, there was a queue at his door before noon? It turns out that people will cross a desert for one honest man. And it was a bowl, Warden. I bought two of them.",
  "item": {
   "n": "Certificate for One Honest Bowl",
   "k": "c",
   "r": 4,
   "l": 35,
   "cr": 34,
   "rg": 31
  },
  "area": {
   "near": "mara",
   "r": 14
  }
 },
 {
  "id": "bf_1",
  "name": "He Tells It Differently Every Time",
  "giver": "hulda",
  "req": [
   "xtb_6"
  ],
  "lv": 22,
  "tale": "Bjarn's Missing Fingers",
  "obj": [
   {
    "t": "talk",
    "who": "bjarn",
    "n": 1,
    "label": "Speak with Bjarn Coldhand",
    "say": "My fingers? Old Hoarjaw bit them off, forty winters back. I was fighting six trolls with a chair leg. ... Eight. There were eight of them. And the chair leg was on fire. Who wants to know? Is it Hulda? You tell her that the chair leg was ALWAYS on fire."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Old Bjarn always says that the troll Hoarjaw bit off his two fingers. Well, you killed Hoarjaw, and I had a look in his belly. It's a hunter's habit, don't be squeamish. There were no fingers. I've heard Bjarn tell that story nineteen times, in nineteen different ways. Once there was a mermaid in it. We're up a mountain, Warden! Go and get the truth out of him. I've bet the whole hall a barrel of ale.",
  "prog": "Ask Bjarn Coldhand how he lost his fingers.",
  "done": "So now it was on fire. That makes twenty ways. You know, Bjarn tells everybody everything. I know things about his feet that I can never forget. So if he keeps lying about this one thing, there's something he doesn't want us to know.",
  "area": {
   "near": "bjarn",
   "r": 14
  }
 },
 {
  "id": "bf_2",
  "name": "The Witness",
  "giver": "hulda",
  "req": [
   "bf_1"
  ],
  "lv": 23,
  "tale": "Bjarn's Missing Fingers",
  "obj": [
   {
    "t": "talk",
    "who": "gunnar",
    "n": 1,
    "label": "Speak with Gunnar Wain",
    "say": "He came home on my father's sledge! My father told me about it. There was no blood, and there was no troll. There was a lot of crying, but it wasn't Bjarn. It was a baby. She was tiny, and blue with cold, and he'd stuffed her down the front of his shirt. My father asked him where his gloves were. Bjarn said that he'd left them on the mountain, and that he didn't need them."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Somebody must have brought Bjarn down off that mountain, forty winters ago. In those days only the Wains had a sledge. Gunnar's father drove it. He's gone now, but Gunnar remembers every story and every passenger. Ask him what his father saw. I'm starting to think that this is about more than a barrel of ale.",
  "prog": "Ask Gunnar Wain in Kettlehearth who came down off the mountain forty winters ago.",
  "done": "There was a baby? Forty winters ago? ... Warden, I'm forty. I was found in the snow. Mother Hesk always told me that some hunter carried me in, and that he wouldn't give his name.",
  "area": {
   "near": "gunnar",
   "r": 14
  }
 },
 {
  "id": "bf_3",
  "name": "Frostbite",
  "giver": "hulda",
  "to": "bjarn",
  "req": [
   "bf_2"
  ],
  "lv": 23,
  "tale": "Bjarn's Missing Fingers",
  "obj": [
   {
    "t": "collect",
    "what": "bf_3_0",
    "n": 1,
    "label": "An old pair of gloves dug out"
   },
   {
    "t": "talk",
    "who": "hesk",
    "n": 1,
    "label": "Speak with Mother Hesk",
    "say": "I promised him I wouldn't tell. He made me swear on a plum. But you've found the gloves, so I'll just say what they already show. He took them off and wrapped them round her feet. They were out on that mountain for a day and a night, Warden, and his hands were bare. He came in and said, \"Is she warm?\" Then he fell down. He never fought any troll."
   }
  ],
  "nodes": [
   {
    "what": "bf_3_0",
    "kind": "gloves",
    "act": "Dig out",
    "x": 72.91,
    "z": -107.91,
    "r": 7.792,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 72.91,
   "z": -107.91,
   "r": 10.909
  },
  "offer": "If his gloves are still up there, then it's true. I have to see them for myself. Look in the white hills, by the old sledge track, and show them to Mother Hesk. She'll know them. And then give them back to Bjarn. I'd do it myself, but I'm not going to cry in front of a man I've beaten at arm wrestling.",
  "prog": "Search the white hills for an old pair of gloves. Show them to Mother Hesk, then to Bjarn.",
  "done": "... So she knows. I never told her, because she'd only have felt that she owed me something. She doesn't owe me a thing! I got to watch her grow up and hit people! She has a left hook like a falling tree! They were the best two fingers I ever spent. ... The chair leg WAS on fire, though. That was a different time.",
  "item": {
   "n": "The Gloves That Came Back",
   "k": "a",
   "r": 4,
   "l": 23,
   "h": 260
  }
 },
 {
  "id": "wolfcub_1",
  "name": "A Very Polite Thief",
  "giver": "ysolde",
  "req": [
   "tusks"
  ],
  "lv": 4,
  "tale": "The Smallest Wolf",
  "obj": [
   {
    "t": "collect",
    "what": "wolfcub_1_0",
    "n": 3,
    "label": "Bait traps checked"
   }
  ],
  "nodes": [
   {
    "what": "wolfcub_1_0",
    "kind": "trap",
    "act": "Check",
    "x": 70,
    "z": -72,
    "r": 8,
    "n": 3,
    "once": true,
    "dx": 20,
    "dz": 24
   }
  ],
  "asks": [
   [
    "Could it be a person?",
    "A person would've taken the trap too. Traps cost money."
   ]
  ],
  "area": {
   "x": 70,
   "z": -72,
   "r": 11.2
  },
  "offer": "Somebody is stealing the bait out of my traps on the Rise. A grown wolf would take the meat and wreck the trap. This one takes the meat and leaves the trap neat. I don't like neat. Go and check three of my traps, and look for tracks.",
  "prog": "Check three of Ysolde's bait traps in the Hollow Wood.",
  "done": "Small paws, and only three of them touch the ground. The fourth one drags. So it's a wolf cub, and it's hurt. ... You can stop looking at me like that. I haven't said anything."
 },
 {
  "id": "wolfcub_2",
  "name": "The White Ear",
  "giver": "ysolde",
  "req": [
   "wolfcub_1"
  ],
  "lv": 4,
  "tale": "The Smallest Wolf",
  "obj": [
   {
    "t": "kill",
    "m": "wolf",
    "n": 5,
    "label": "Bramble Wolves driven back from the den"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I know whose cub it is. Eight days ago I shot a she-wolf with one white ear, because she was after the sheep. I didn't know she had a little one. That's my mistake, so it's my job to put it right. The other wolves won't feed a cub that can't run. Drive them away from the den, and I'll go in and get it.",
  "prog": "Drive five Bramble Wolves away from the den.",
  "done": "I've got it. It's inside my coat. It bit me twice, and then it fell asleep. Don't tell anybody in the village. They think I'm frightening, and I need them to go on thinking it.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "wolfcub_3",
  "name": "Something for the Leg",
  "giver": "ysolde",
  "req": [
   "wolfcub_2"
  ],
  "lv": 5,
  "tale": "The Smallest Wolf",
  "obj": [
   {
    "t": "collect",
    "what": "wolfcub_3_0",
    "n": 5,
    "label": "Bunches of moonmint picked"
   },
   {
    "t": "talk",
    "who": "pip",
    "n": 1,
    "label": "Speak with Pip Wickhollow",
    "say": "Moonmint? That's for sore legs! Is somebody hurt? Is it Ysolde? Is it a SECRET? You don't have to say. I'm very good at secrets. I've only ever told eleven."
   }
  ],
  "nodes": [
   {
    "what": "wolfcub_3_0",
    "kind": "herb",
    "act": "Pick",
    "x": -18.29,
    "z": 44.86,
    "r": 12.245,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -18.29,
   "z": 44.86,
   "r": 17.143
  },
  "offer": "The leg isn't broken, but it's hot and swollen. Moonmint will bring that down, and it grows by Maren's garden. Pip knows the good patches. Tell him that it's for my knee.",
  "prog": "Pick moonmint by Elder Maren's garden, and ask Pip where the good patches are.",
  "done": "Good, this is the fresh kind. The cub ate one bunch and sneezed on the rest. ... Pip knows, doesn't he? Then by supper time the whole village will know. Well. I've been chased by worse than a village."
 },
 {
  "id": "wolfcub_4",
  "name": "The Rule of the Lantern",
  "giver": "ysolde",
  "to": "maren",
  "req": [
   "wolfcub_3"
  ],
  "lv": 5,
  "tale": "The Smallest Wolf",
  "obj": [
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "I lost two lambs to wolves last winter, so no, I'm not happy. But I went over there to shout at her, and that thing looked up at me and fell over its own feet. I've made it a collar. I'm still not happy. It's a very SMALL collar."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "They're going to vote on it tonight, and I'm no good at speeches. I shoot things, and then I go home. Hear what Tobbin has to say, because he's the angriest. Then ask Maren what the old rule is. She'll know which one I mean.",
  "prog": "Hear what Tobbin thinks about the wolf cub, then ask Elder Maren about the old rule.",
  "done": "The old rule is the first one that this village ever wrote down: whatever comes to our lanterns after dark may stay until it's well. It was meant for people. But it says \"whatever\", and I'm the one who looks after the book. So the cub stays. Ysolde has named it Button. She told me that as if somebody had forced her to.",
  "item": {
   "n": "Ysolde's Second-Best Gloves",
   "k": "a",
   "r": 3,
   "l": 5,
   "h": 52
  },
  "area": {
   "near": "tobbin",
   "r": 14
  }
 },
 {
  "id": "fortyone_1",
  "name": "One Too Many",
  "giver": "corwin",
  "req": [
   "hides"
  ],
  "lv": 9,
  "tale": "Yan, Tan, Tethera",
  "obj": [
   {
    "t": "collect",
    "what": "fortyone_1_0",
    "n": 5,
    "label": "Tufts of odd wool collected"
   }
  ],
  "nodes": [
   {
    "what": "fortyone_1_0",
    "kind": "wool",
    "act": "Collect",
    "x": 20,
    "z": 125.18,
    "r": 11.688,
    "n": 5,
    "once": true
   }
  ],
  "asks": [
   [
    "Isn't an extra sheep a good thing?",
    "You'd think so. But they all have names, you see, and I don't know what to call him."
   ]
  ],
  "area": {
   "x": 20,
   "z": 125.18,
   "r": 16.363
  },
  "offer": "I have forty sheep, and every night I count forty-one. I've tried it forwards, I've tried it backwards, and I've tried it after a good sleep. We count the old way up here: yan, tan, tethera, one pebble from this pocket to that one for every sheep. And there's always one pebble too many. Have a look at the wool on the thorn bushes, and tell me if any of it's strange.",
  "prog": "Collect odd tufts of wool from the thorn bushes on the downs.",
  "done": "This tuft has a thread in it. A sewing thread! Sheep don't sew. So one of my flock is wearing his wool instead of growing it. That means there's a person in the middle of my sheep, and he's been there for two weeks. He must be very good at it."
 },
 {
  "id": "fortyone_2",
  "name": "Pies and Pennies",
  "giver": "corwin",
  "req": [
   "fortyone_1"
  ],
  "lv": 9,
  "tale": "Yan, Tan, Tethera",
  "obj": [
   {
    "t": "talk",
    "who": "hedda",
    "n": 1,
    "label": "Speak with Hedda Brightwater",
    "say": "Yes, a pie goes missing every night! But there's a copper on the sill every morning. He pays, he wipes his feet, and he brings the dish back CLEAN. If that's a thief, I'd like to swap him for some of my guests."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I haven't said a word to him. If you frighten one of them, they all run. But he must be eating something, and it can't be grass. Ask Hedda down at the inn. If food goes missing in Wayrest, she knows about it to the crumb.",
  "prog": "Ask Hedda if any food has gone missing in Wayrest.",
  "done": "He pays for his pies with coppers. Do you know who carries nothing but copper? The Coppercut Bandits. That's how they got the name. So he's one of theirs, and he's run away from them, and he's hiding with my sheep. ... It was cold last night. I left a blanket out. I said out loud that it was for the sheep.",
  "area": {
   "near": "hedda",
   "r": 14
  }
 },
 {
  "id": "fortyone_3",
  "name": "Wolves Without Fur",
  "giver": "corwin",
  "req": [
   "fortyone_2"
  ],
  "lv": 10,
  "tale": "Yan, Tan, Tethera",
  "obj": [
   {
    "t": "kill",
    "m": "bandit",
    "n": 6,
    "label": "Coppercut Bandits sent home"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Three men came by today and asked me if I'd seen a lad called Wat. They said that he owes them four years of work. Nobody owes four years at fifteen. They're camped out by the quarry road. I'm not a fighter, but I've kept wolves off this flock for thirty years, and that makes him part of the flock. Would you see them off for me?",
  "prog": "Drive off the Coppercut Bandits who are looking for the boy.",
  "done": "They've gone? Then I'll tell him. I'll do it the usual way. I'll sit down by the fire, and I'll tell it to Dorothy, loud enough for him to hear.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "fortyone_4",
  "name": "Forty and One",
  "giver": "corwin",
  "req": [
   "fortyone_3"
  ],
  "lv": 11,
  "tale": "Yan, Tan, Tethera",
  "obj": [
   {
    "t": "talk",
    "who": "perrin",
    "n": 1,
    "label": "Speak with Perrin Wain",
    "say": "A boy came to me and asked how much a cart ride to the coast would be. I told him. He thought about it for a while, and then he said, \"And how much would a sheepdog be?\" I don't think that he wants the cart, Warden."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "He's talking to me now. He came out of the wool on Tuesday, and he said sorry to every single sheep. I told him that he's free to go anywhere he likes. Now I'm worried that he'll go. He went down to see Perrin about a cart this morning. Could you find out? I can't ask him myself. I'd go red.",
  "prog": "Ask Perrin Wain whether the boy wants to leave.",
  "done": "A sheepdog? He asked about a SHEEPDOG? ... Then he's staying. I counted last night. Yan, tan, tethera, all the way round, and there was a pebble left over, as always. I've given it to him. He keeps it in his own pocket now.",
  "item": {
   "n": "The Forty-First Pebble",
   "k": "c",
   "r": 3,
   "l": 11,
   "cr": 10,
   "rg": 7
  },
  "area": {
   "near": "perrin",
   "r": 14
  }
 },
 {
  "id": "normalvoice_1",
  "name": "Dear Son",
  "giver": "pike",
  "req": [
   "rustback"
  ],
  "lv": 11,
  "tale": "A Letter at Normal Volume",
  "obj": [
   {
    "t": "collect",
    "what": "normalvoice_1_0",
    "n": 4,
    "label": "Thrown-away letters picked up"
   }
  ],
  "nodes": [
   {
    "what": "normalvoice_1_0",
    "kind": "paper",
    "act": "Pick up",
    "x": 121.43,
    "z": 36.86,
    "r": 5.714,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 121.43,
   "z": 36.86,
   "r": 8
  },
  "offer": "I'm trying to WRITE to my SON! He left home three years ago, and we were both shouting at the time! I've started the letter nine times, and every time I read it, it's SHOUTING at him! I threw them all over the camp. Pick them up before the men find them! And don't READ them! ... Then tell me what you THINK!",
  "prog": "Pick up the letters that Foreman Pike threw away around his camp.",
  "done": "Well? ... Yes. I know. \"GET A HAT. IT IS COLD UP THERE.\" That's the best one, and it's still terrible. I wanted to say something else. It came out as a hat."
 },
 {
  "id": "normalvoice_2",
  "name": "How to Talk Quietly",
  "giver": "pike",
  "req": [
   "normalvoice_1"
  ],
  "lv": 12,
  "tale": "A Letter at Normal Volume",
  "obj": [
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "I measured his voice once. It carries four hundred and six paces. But he whispers when he talks to the pit pony, and that carries only two. Tell him to write it as if he were writing to the pony."
   },
   {
    "t": "talk",
    "who": "odo",
    "n": 1,
    "label": "Speak with Odo Brisk",
    "say": "I've known him for thirty years. After his wife died, the quarry was very quiet. He started shouting that week. I think that he can't stand the quiet, Warden. I've never told him that I noticed."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Ask around for me! Ask how a man says a thing WITHOUT shouting it! Try Lise, she never raises her voice, and it's HORRIBLE! And ask Odo. He's known me longest. But don't say that I asked!",
  "prog": "Ask Lise Coppervein and Odo Brisk how a man can say something without shouting it.",
  "done": "The pony. ... She said the pony? And Odo said... hm. He never told me that he noticed. ... No, I'm all right. It's the dust. There's a great deal of dust in a quarry.",
  "area": {
   "near": "lise",
   "r": 14
  }
 },
 {
  "id": "normalvoice_3",
  "name": "The Good Chisel",
  "giver": "pike",
  "req": [
   "normalvoice_2"
  ],
  "lv": 12,
  "tale": "A Letter at Normal Volume",
  "obj": [
   {
    "t": "collect",
    "what": "normalvoice_3_0",
    "n": 1,
    "label": "His son's old chisel found"
   },
   {
    "t": "kill",
    "m": "beetle",
    "n": 5,
    "label": "Ironshell Beetles cleared off"
   }
  ],
  "nodes": [
   {
    "what": "normalvoice_3_0",
    "kind": "tools",
    "act": "Find",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "His name's Pell. He never wanted to cut stone. He wanted to know how the WATER got through it. I said that was no job for a Pike, and I threw his chisel down the pit, and he left in the morning. I want to send it back to him. It's still down there somewhere, under the beetles.",
  "prog": "Find Pell's old chisel in the quarry, and clear off the Ironshell Beetles.",
  "done": "That's the one. It has his mark on the handle, look: a little wavy line. He told me that it was a river. I told him that it was crooked. Leave it with me. I've got a letter to write, and I'm going to write it to a pony."
 },
 {
  "id": "normalvoice_4",
  "name": "Delivered by Hand",
  "giver": "pike",
  "to": "pell",
  "req": [
   "normalvoice_3"
  ],
  "lv": 15,
  "tale": "A Letter at Normal Volume",
  "obj": [
   {
    "t": "talk",
    "who": "halvard",
    "n": 1,
    "label": "Speak with Halvard Stone",
    "say": "Pell Pike? Yes, he's inside. Down the long stair, up on the terrace, by the pump under the frozen waterfall. He looks after the hot pipes. He talked to me for an hour about a valve. I've never felt so warm, or so tired."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "He's in Frostwatch. He mends the pipes in the city under the mountain. I've put it all in this envelope, and the chisel as well. Halvard at the gate can tell you where to find him. Don't say anything to him from me. It's all in there. I used the small letters.",
  "prog": "Take the letter and the chisel to Pell Pike, in the city of Frostwatch. Ask Halvard at the gate where to find him.",
  "done": "From my dad? Is he ill? Is he shouting? There are no capital letters in it! He says the hat's optional, he says that he drew my river on the office door, and he says... sorry. Could you hold this wrench? ... He says that the water always did get through. He's been thinking about it. I'm going to write back. I'm going to use very BIG letters, so that he feels at home.",
  "item": {
   "n": "Pell's Crooked River",
   "k": "w",
   "r": 4,
   "l": 15,
   "d": 39
  },
  "area": {
   "near": "halvard",
   "r": 14
  }
 },
 {
  "id": "oneboot_1",
  "name": "Left Behind",
  "giver": "tamsin",
  "req": [
   "toads"
  ],
  "lv": 12,
  "tale": "Sixty-Two Boots",
  "obj": [
   {
    "t": "collect",
    "what": "oneboot_1_0",
    "n": 4,
    "label": "Lost boots pulled out of the mud"
   }
  ],
  "nodes": [
   {
    "what": "oneboot_1_0",
    "kind": "boots",
    "act": "Pull out",
    "x": -140,
    "z": 5.18,
    "r": 9.091,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "Why do you keep them?",
    "Because somebody walked home on one foot that day. I'd like them to know that it was the right choice."
   ]
  ],
  "area": {
   "x": -140,
   "z": 5.18,
   "r": 12.727
  },
  "offer": "People think that a guide's job is to know the path. It isn't. It's to know what to leave behind. When the bog has your foot, you give it the boot, and you live. I go back for the boots later. I've got sixty-two on a shelf at home, all washed. There are four new ones out past the lamp. Would you get them for me? You're lighter than I am.",
  "prog": "Pull four lost boots out of the mud in the Drowned Fen.",
  "done": "Thank you. Look at this one, it has a bell on it. That's from a dancer, or from a very worried mother. I'll give it a good scrub. Come back when they're dry, and we'll see who they belong to."
 },
 {
  "id": "oneboot_2",
  "name": "Finders, Keepers, Returners",
  "giver": "tamsin",
  "req": [
   "oneboot_1"
  ],
  "lv": 13,
  "tale": "Sixty-Two Boots",
  "obj": [
   {
    "t": "talk",
    "who": "wenna",
    "n": 1,
    "label": "Speak with Old Wenna",
    "say": "That's mine! I lost it eleven years ago, and I've been telling people that a pike ate it. Give it here. ... She POLISHED it. That silly girl. Tell her that it still pinches. And tell her that I said thank you, but say it quickly."
   },
   {
    "t": "talk",
    "who": "corwin",
    "n": 1,
    "label": "Speak with Corwin Hale",
    "say": "Oh, the one with the bell! That's Dorothy's. She was a very small lamb, and she would keep wandering off, so we made her four little boots. I thought that the bog had got her that day, but she came home with three."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Two of them have marks that I know. This one smells of cloves, so it's Wenna's. And the one with the bell has \"Downs\" stitched inside, so ask the shepherd, Corwin Hale. I never charge for it. I'd just like to know how the story ended.",
  "prog": "Take the boots to Wenna in the fen and to Corwin Hale at Wayrest.",
  "done": "A LAMB! I had it down as a dancer! ... That's fifty-nine on the shelf now, then. You know, I don't think I've ever told anybody how it feels when one of them goes home. It's as if the path gets a bit wider.",
  "area": {
   "near": "wenna",
   "r": 14
  }
 },
 {
  "id": "oneboot_3",
  "name": "The Oldest One",
  "giver": "tamsin",
  "req": [
   "oneboot_2"
  ],
  "lv": 13,
  "tale": "Sixty-Two Boots",
  "obj": [
   {
    "t": "collect",
    "what": "oneboot_3_0",
    "n": 1,
    "label": "A very old boot dug out by the lamp"
   },
   {
    "t": "kill",
    "m": "wisp",
    "n": 4,
    "label": "Marsh Wisps chased from the old path"
   }
  ],
  "nodes": [
   {
    "what": "oneboot_3_0",
    "kind": "boots",
    "act": "Dig out",
    "x": -131.09,
    "z": 3.73,
    "r": 1.558,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -131.09,
   "z": 3.73,
   "r": 2.181
  },
  "offer": "There's one that I've never gone back for. It's by the old lamp, and it's been there for twenty years. The wisps hang about there. I tell people that's why. It isn't why. Would you go? You don't need to ask me about it until you've got it.",
  "prog": "Dig out the old boot by the fen lamp, and chase off the Marsh Wisps.",
  "done": "That's hers. It's my mother's. She was the guide before me. I was six, and I stepped off the path, and she threw me back onto it. That took both of her feet. ... She was holding me up over her head, Warden. She was still telling me which way was home."
 },
 {
  "id": "oneboot_4",
  "name": "The Shelf by the Door",
  "giver": "tamsin",
  "req": [
   "oneboot_3"
  ],
  "lv": 14,
  "tale": "Sixty-Two Boots",
  "obj": [
   {
    "t": "use",
    "what": "oneboot_4_0",
    "n": 3,
    "label": "Boot posts put up along the path"
   }
  ],
  "nodes": [
   {
    "what": "oneboot_4_0",
    "kind": "bootpost",
    "act": "Put up",
    "x": -132,
    "z": 17.91,
    "r": 10.39,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -132,
   "z": 17.91,
   "r": 14.546
  },
  "offer": "I've been hiding that shelf, as if it was a sad thing. It's fifty-nine people who got home! So I'm going to put the boots on posts, along the safe path. If you can see a boot, you're on the right way. Help me put up the first three. Hers goes at the front.",
  "prog": "Put up three boot posts along the safe path through the fen.",
  "done": "It looks completely mad. Fifty-nine boots on sticks! But a carter came through this morning, all by himself, in the fog, and he never put a foot wrong. He asked me who made the path. I said that my mother did. \"Left foot, right foot,\" she used to say. \"And don't stop to look at me.\"",
  "item": {
   "n": "Waders of the Wide Path",
   "k": "a",
   "r": 3,
   "l": 14,
   "h": 153
  }
 },
 {
  "id": "nose_1",
  "name": "Too Much Salt",
  "giver": "dagny",
  "req": [
   "beacon"
  ],
  "lv": 15,
  "tale": "Bread by the Forge Bell",
  "obj": [
   {
    "t": "talk",
    "who": "greta",
    "n": 1,
    "label": "Speak with Greta Hollin",
    "say": "Dagny's bread? It's a brick, dear. It's been a brick since the spring, and before that it was the best in the mountain. Nobody dares to tell her. Last week she put salt in twice, and Oskar cried, and he told her that it was joy."
   },
   {
    "t": "collect",
    "what": "nose_1_1",
    "n": 1,
    "label": "Dagny's order book looked at"
   }
  ],
  "nodes": [
   {
    "what": "nose_1_1",
    "kind": "look",
    "act": "Look at",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 1,
    "once": true,
    "city": "frost",
    "near": "dagny",
    "at": [
     [
      145.2,
      46.900000000000006
     ]
    ]
   }
  ],
  "asks": [
   [
    "What happens to the first loaf?",
    "It goes into the forge. It always has. The fire feeds us, so we feed the fire. And it's never once complained, which is more than I can say for my customers."
   ]
  ],
  "area": {
   "near": "dagny",
   "r": 28
  },
  "offer": "Morning, or evening, I never know. Down here there isn't any sun, so the whole city tells the time by my bread. First bell of the forge, first loaf. But people have started to buy less, and they won't tell me why. Look in my order book, and ask Greta at the inn. Be quick, I've got forty minutes until the rye.",
  "prog": "Look at the order book by Dagny's oven on the upper terrace of Frostwatch, and ask Greta what's wrong with the bread.",
  "done": "Salt, twice. I see. ... Shut the oven door, would you? I don't want the queue to hear this. I can't smell anything, Warden. There was a fire in the flour store last spring, and I breathed in too much smoke. I've been baking from memory for nine months. I thought that I was getting away with it."
 },
 {
  "id": "nose_2",
  "name": "What the Healer Said",
  "giver": "dagny",
  "req": [
   "nose_1"
  ],
  "lv": 15,
  "tale": "Bread by the Forge Bell",
  "obj": [
   {
    "t": "talk",
    "who": "ilse",
    "n": 1,
    "label": "Speak with Sister Ilse",
    "say": "I've looked at her nose, and I won't lie to you: it may come back, and it may not. But that isn't what's making her ill. She's making herself ill, by hiding it. Tell her to do what every one-eyed archer does. Get a friend to stand on the other side."
   },
   {
    "t": "collect",
    "what": "nose_2_1",
    "n": 4,
    "label": "Frost flowers picked for the healer"
   }
  ],
  "nodes": [
   {
    "what": "nose_2_1",
    "kind": "iceflower",
    "act": "Pick",
    "x": -37.96,
    "z": -140,
    "r": 5.181,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -37.96,
   "z": -140,
   "r": 7.253
  },
  "offer": "Sister Ilse wants frost flowers from the ridge, for a steam cure. I've been too busy to go. That's not true. I've been too scared. If she says that it'll never come back, then I'm a baker who can't smell bread, and what sort of a thing is that?",
  "prog": "Pick frost flowers on the ridge, and speak with Sister Ilse about Dagny.",
  "done": "Steam did nothing, except for my hair. But a friend on the other side... You know, there's a lad who eats his lunch by my oven every single day. He's the pipe boy. He told me on Monday that my rye was four minutes over. He was RIGHT. I threw a bun at him."
 },
 {
  "id": "nose_3",
  "name": "Help Wanted",
  "giver": "dagny",
  "to": "pell",
  "req": [
   "nose_2"
  ],
  "lv": 16,
  "tale": "Bread by the Forge Bell",
  "obj": [
   {
    "t": "kill",
    "m": "bear",
    "n": 5,
    "label": "Rimeback Bears cleared off the flour road"
   },
   {
    "t": "collect",
    "what": "nose_3_1",
    "n": 3,
    "label": "Barrels of flour brought back"
   }
  ],
  "nodes": [
   {
    "what": "nose_3_1",
    "kind": "keg",
    "act": "Bring back",
    "x": 6.85,
    "z": -145.21,
    "r": 4.857,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 6.85,
   "z": -145.21,
   "r": 6.8
  },
  "offer": "I'm going to ask him. But first I need something for him to smell! The flour sledge tipped over on the gate road, and there are bears sitting on it. Get three barrels back, and then go and see Pell, he's by the pump along the terrace. Say that I'm looking for somebody with a nose. Say that it's paid. Don't say that I'm nervous.",
  "prog": "Bring back three barrels of flour from the gate road, clear off the bears, and make Dagny's offer to Pell.",
  "done": "Me? Dagny wants ME? I can smell a leaking pipe through two walls, so I can certainly smell a loaf! I've been wanting to say something about the salt since April! Does she know that she hums when it's going well? Nobody's told her? I'll tell her. I'll tell her everything! Oh, this is going to be the best lunch of my life!"
 },
 {
  "id": "nose_4",
  "name": "First Loaf",
  "giver": "dagny",
  "req": [
   "nose_3"
  ],
  "lv": 17,
  "tale": "Bread by the Forge Bell",
  "obj": [
   {
    "t": "use",
    "what": "nose_4_0",
    "n": 1,
    "label": "The first loaf given to the forge"
   }
  ],
  "nodes": [
   {
    "what": "nose_4_0",
    "kind": "look",
    "act": "Feed",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 1,
    "once": true,
    "city": "frost",
    "near": "brann",
    "at": [
     [
      98.5,
      9.9
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "brann",
   "r": 28
  },
  "offer": "He says it's ready. He says that it smells like Sunday. I'll have to believe him, and do you know, I do. You take the first loaf down to the forge today, Warden. The whole street's watching. Throw it well in, and say, \"Fire keep you.\" That's all there is to it.",
  "prog": "Give the first loaf to the Great Forge in the middle of Frostwatch.",
  "done": "Did you hear them? They CHEERED! There's a queue all the way to the pump! ... He's told me about the humming. I had no idea. He says that I stopped doing it in the spring, and that I started again this morning, at about ten past the rye.",
  "item": {
   "n": "Heel of the First Loaf",
   "k": "c",
   "r": 4,
   "l": 17,
   "cr": 14,
   "rg": 10
  }
 },
 {
  "id": "quietcrop_1",
  "name": "Speak Softly",
  "giver": "ulf",
  "req": [
   "beacon"
  ],
  "lv": 18,
  "tale": "The Quiet Crop",
  "obj": [
   {
    "t": "collect",
    "what": "quietcrop_1_0",
    "n": 3,
    "label": "Mushroom beds looked at"
   }
  ],
  "nodes": [
   {
    "what": "quietcrop_1_0",
    "kind": "look",
    "act": "Look at",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 3,
    "once": true,
    "city": "frost",
    "near": "ulf",
    "at": [
     [
      171.6,
      47.300000000000004
     ],
     [
      174.4,
      47.300000000000004
     ],
     [
      177.2,
      47.300000000000004
     ]
    ]
   }
  ],
  "asks": [
   [
    "They're mushrooms. They can't hear you.",
    "... They heard that."
   ]
  ],
  "area": {
   "near": "ulf",
   "r": 28
  },
  "offer": "Shh. Come closer. They don't like loud voices. I grow the mushrooms, and half of what this city eats comes from these racks. But this month they've stopped growing. I water them, I sing to them, and I tell them the news. Please have a look at the beds. Use your eyes, not your voice.",
  "prog": "Look at three of Ulf's mushroom beds on the upper terrace of Frostwatch.",
  "done": "Cold? The soil's COLD? Well, there it is. There's a hot pipe from the forge behind these racks, and that's what keeps them happy. If the soil's cold, then the pipe's cold. So somebody's taking my heat. ... Sorry, everyone. I raised my voice. It won't happen again."
 },
 {
  "id": "quietcrop_2",
  "name": "Follow the Pipe",
  "giver": "ulf",
  "req": [
   "quietcrop_1"
  ],
  "lv": 18,
  "tale": "The Quiet Crop",
  "obj": [
   {
    "t": "talk",
    "who": "pell",
    "n": 1,
    "label": "Speak with Pell Pike",
    "say": "Pipe nine? No, no, there's no leak, I checked it on Monday, and on Tuesday, and also on Monday night! The heat goes in and it doesn't come out at Ulf's! Somebody's put in an extra tap, a really neat one, and it runs up to the gate! I'd like to meet whoever did it! And tell them off!"
   },
   {
    "t": "use",
    "what": "quietcrop_2_1",
    "n": 1,
    "label": "The secret tap shut"
   }
  ],
  "nodes": [
   {
    "what": "quietcrop_2_1",
    "kind": "look",
    "act": "Shut",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 1,
    "once": true,
    "city": "frost",
    "near": "pell",
    "at": [
     [
      248.4,
      47.4
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "pell",
   "r": 28
  },
  "offer": "Young Pell looks after the pipes. He's a good lad, but he talks like a kettle, so I have to see him outside. Ask him where my heat's going. If there's a tap that shouldn't be there, shut it, please. Then come and tell me about it. In here. Quietly.",
  "prog": "Ask Pell about the pipe, and shut the secret tap near the pump on the terrace.",
  "done": "It went to the gate? But there's nobody at the gate. There's only Halvard, and he's a warden, and wardens aren't allowed a fire while they're on duty. It would be a serious matter for him, if somebody were to report it. ... Let's not report it. Let's go and ask him."
 },
 {
  "id": "quietcrop_3",
  "name": "There Was an Incident",
  "giver": "ulf",
  "to": "halvard",
  "req": [
   "quietcrop_2"
  ],
  "lv": 19,
  "tale": "The Quiet Crop",
  "obj": [
   {
    "t": "kill",
    "m": "frostwolf",
    "n": 5,
    "label": "Frostfang Wolves driven from the gate"
   },
   {
    "t": "collect",
    "what": "quietcrop_3_1",
    "n": 4,
    "label": "Tufts of white hair followed"
   }
  ],
  "nodes": [
   {
    "what": "quietcrop_3_1",
    "kind": "wool",
    "act": "Follow",
    "x": -16.03,
    "z": -145.99,
    "r": 3.886,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -16.03,
   "z": -145.99,
   "r": 5.44
  },
  "offer": "Go and see him for me. I don't do well with outside. It's very loud. They say that he's been taking hay up there, and that there are tufts of white hair in the snow, and that the wolves have been sniffing round the gate. So be careful. And be kind. A man doesn't steal a mushroom's blanket for nothing.",
  "prog": "Follow the tufts of white hair near the gate, drive off the Frostfang Wolves, then speak with Halvard Stone.",
  "done": "All right. ALL RIGHT. You've seen the hair. Yes. It's a goat. I always ask people if they've got any goats, because goats aren't allowed through this gate. It's my own rule. I made it after the incident. And in the first snow SHE turned up, with no owner, and she looked at me. She's in the old guard hut. She's called Regulation."
 },
 {
  "id": "quietcrop_4",
  "name": "Regulation",
  "giver": "halvard",
  "to": "ulf",
  "req": [
   "quietcrop_3"
  ],
  "lv": 19,
  "tale": "The Quiet Crop",
  "obj": [
   {
    "t": "talk",
    "who": "brannoc",
    "n": 1,
    "label": "Speak with Brannoc Vell",
    "say": "A goat. In my guard hut. On my heating. ... Does she bite? Good. I've got forty wardens, and not one of them can keep the bakers' boys off the sledges. Write her down as a warden. Half pay. And tell Halvard that if he'd asked me, I would've said yes in the first place."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I'll have to tell the captain. I've put it in writing. It's eleven pages long, and there's a drawing of her. Would you take it to him for me? He's in the Hall of the Elders. If I lose my post, then I lose it. But tell him that she's no trouble. She only ate the ONE flag.",
  "prog": "Tell Captain Brannoc Vell about the goat, then bring the news to Ulf.",
  "done": "A goat with a job! So she gets her own pipe, and I get mine back. Look, they're coming up already. Three new caps since this morning. I've told them the whole story, and they liked the part about the flag. ... You can say goodbye to them if you want to. Go on. They like you. You've got a nice low voice.",
  "item": {
   "n": "Regulation's Half-Pay Bell",
   "k": "a",
   "r": 4,
   "l": 19,
   "h": 212
  },
  "area": {
   "near": "brannoc",
   "r": 14
  }
 },
 {
  "id": "blankline_1",
  "name": "Four Thousand and One",
  "giver": "signy",
  "req": [
   "beacon"
  ],
  "lv": 17,
  "tale": "The Blank Line",
  "obj": [
   {
    "t": "use",
    "what": "blankline_1_0",
    "n": 1,
    "label": "The wall of names read"
   }
  ],
  "nodes": [
   {
    "what": "blankline_1_0",
    "kind": "look",
    "act": "Read",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 1,
    "once": true,
    "city": "frost",
    "near": "signy",
    "at": [
     [
      8.2,
      47.5
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "signy",
   "r": 28
  },
  "offer": "This is the wall of names. It has everybody on it who helped to dig this city, from the first pick to the last. I'm the carver. I keep it clean, I keep it correct, and I don't make speeches. There are four thousand names. And there's one line in the middle with nothing on it. Go and look at it. Then tell me what's odd.",
  "prog": "Read the wall of names on the upper terrace of Frostwatch.",
  "done": "Quite right. The other lines are rough, and that one's smooth. It isn't new stone. It's been touched. Everyone who walks past puts a hand on it, just for a moment. I asked forty people why. Not one of them knew that they were doing it. I looked down this morning, and my own hand was on it."
 },
 {
  "id": "blankline_2",
  "name": "The Grandmother Answer",
  "giver": "signy",
  "req": [
   "blankline_1"
  ],
  "lv": 17,
  "tale": "The Blank Line",
  "obj": [
   {
    "t": "talk",
    "who": "hesk",
    "n": 1,
    "label": "Speak with Mother Hesk",
    "say": "The smooth line? Oh, yes! My grandmother took me down there when I was small, and she put my hand on it. I asked her whose it was. She said, \"It's for the one who went first, dear.\" I said, \"First at what?\" And she opened her mouth, and she'd lost it. It was like a word on the tip of your tongue. She was cross about it all day."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The city is three hundred years old, and nobody writes down what everybody knows. So I need somebody's grandmother. The oldest person I can think of is Mother Hesk, in Kettlehearth. She'll talk. That's her great strength. Please bring me back only the useful part.",
  "prog": "Ask Mother Hesk in Kettlehearth about the smooth line.",
  "done": "\"The one who went first.\" So there was a person, and he or she did something before anybody else did. And three hundred years later, a whole city still says thank you with its fingers, and has no idea why. ... That's a fact, by the way. It isn't a speech.",
  "area": {
   "near": "hesk",
   "r": 14
  }
 },
 {
  "id": "blankline_3",
  "name": "The First Lamp in the Dark",
  "giver": "signy",
  "req": [
   "blankline_2"
  ],
  "lv": 18,
  "tale": "The Blank Line",
  "obj": [
   {
    "t": "collect",
    "what": "blankline_3_0",
    "n": 3,
    "label": "Pages of the diggers' log dug up"
   },
   {
    "t": "kill",
    "m": "rimealpha",
    "n": 1,
    "label": "Rimeclaw, Pack Alpha"
   }
  ],
  "nodes": [
   {
    "what": "blankline_3_0",
    "kind": "paper",
    "act": "Dig up",
    "x": 2,
    "z": -156.27,
    "r": 1.558,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 2,
   "z": -156.27,
   "r": 2.181
  },
  "offer": "The first diggers camped outside, by the old fire below the gate. They must have kept a log, because diggers always do. It'll be under the snow there. That's Rimeclaw's ground, and his pack won't let anybody dig in it. I'm sorry about that. I'd come along, but I'd only correct your grip.",
  "prog": "Dig up the pages of the diggers' log at the old fire below the gate, and defeat Rimeclaw.",
  "done": "Here it is. \"Day nine. The mountain put out every torch we had. We couldn't see our own hands. Then one of us walked on ahead into the dark with a lamp, and the lamp stayed lit, and we all followed it in.\" And then there's a gap. There's a hole in the sentence, exactly as long as a name. The ink isn't scratched out, Warden. It just isn't there."
 },
 {
  "id": "blankline_4",
  "name": "What to Carve",
  "giver": "signy",
  "req": [
   "blankline_3"
  ],
  "lv": 19,
  "tale": "The Blank Line",
  "obj": [
   {
    "t": "talk",
    "who": "brannoc",
    "n": 1,
    "label": "Speak with Brannoc Vell",
    "say": "I touch it too. Every morning, before the watch. My captain did, and so did his. I always thought that it was for luck. ... Don't guess at a name, Signy. A wrong name's worse than none. Carve what we know."
   },
   {
    "t": "talk",
    "who": "dagny",
    "n": 1,
    "label": "Speak with Dagny Oatsworn",
    "say": "I leave a bun there on Fridays. I couldn't tell you why. It just feels rude not to."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I've been the carver for twenty-six years, and I've never left a line unfinished. I could make up a name. It would look very tidy. Ask the captain what he thinks. And ask Dagny, because I've seen who leaves the bun.",
  "prog": "Ask Captain Brannoc Vell and Dagny the baker what should be on the blank line.",
  "done": "Carve what we know. Yes. ... I've done it. It took me all night, and it's only nine words. \"Somebody went first. We came after. We say thank you.\" I left the stone smooth underneath, so that people can still put a hand on it. ... All right. That one WAS a speech. Don't tell anyone.",
  "item": {
   "n": "A Chip from the Smooth Line",
   "k": "c",
   "r": 4,
   "l": 19,
   "cr": 16,
   "rg": 12
  },
  "area": {
   "near": "brannoc",
   "r": 14
  }
 },
 {
  "id": "ashbys_1",
  "name": "The Better Ashby",
  "giver": "mott",
  "req": [
   "b_kettle"
  ],
  "lv": 18,
  "tale": "Ashby and Ashby",
  "obj": [
   {
    "t": "talk",
    "who": "garrow",
    "n": 1,
    "label": "Speak with Garrow Flint",
    "say": "His brother? Oh, yes. Mott's got a brother down in Hollowmere, and he's a smith as well. They haven't spoken for eleven years. But every winter Mott sends him one thing that's wrong. Last year it was a box of left gloves. I believe that's how they say \"I'm still alive\"."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Fresh bread, good furs, fair prices! I'm the finest Ashby in the trade. There's another one, down in the south. He sells... oh, I don't know, buckets. We don't talk. I've got a parcel for him, as it happens. Ask Garrow, he helps me choose them. Then come back, and I'll do you a price for the delivery.",
  "prog": "Ask Garrow Flint about Mott's brother.",
  "done": "Garrow talks too much. All right, yes, it's true. Father left one hammer, and he had two sons. We both wanted it. We shouted, and I took it, and I walked north until I ran out of road. It's under my counter. I've never once used it. It's a very good hammer. I can't look at it.",
  "area": {
   "near": "garrow",
   "r": 14
  }
 },
 {
  "id": "ashbys_2",
  "name": "A Box of Left Gloves",
  "giver": "mott",
  "to": "tobbin",
  "req": [
   "ashbys_1"
  ],
  "lv": 18,
  "tale": "Ashby and Ashby",
  "obj": [
   {
    "t": "collect",
    "what": "ashbys_2_0",
    "n": 3,
    "label": "Single snowshoes collected"
   }
  ],
  "nodes": [
   {
    "what": "ashbys_2_0",
    "kind": "snowshoe",
    "act": "Collect",
    "x": 72.91,
    "z": -107.91,
    "r": 7.792,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 72.91,
   "z": -107.91,
   "r": 10.909
  },
  "offer": "This year it's going to be snowshoes. One of each pair. He lives in a place where it hardly ever snows, so it's a double insult. I'm rather proud of it. Pick up three odd ones out on the white hills, the elk hunters lose them all the time. Then take them to Tobbin, in Hollowmere. Watch his face. I want to know EVERYTHING about his face.",
  "prog": "Collect three single snowshoes on the white hills, and take them to Tobbin Ashby in Hollowmere.",
  "done": "Three snowshoes, and all of them left ones. HA! ... He's still alive, then. That's good. I mean, that's typical! Do you know what I do with them, Warden? I've kept them all. The gloves are on my wall. Eleven years of the worst presents in the world. Hang on, I've got one for him too. It's a kettle. It hasn't got a bottom."
 },
 {
  "id": "ashbys_3",
  "name": "No Arguments in the Water",
  "giver": "tobbin",
  "to": "hesk",
  "req": [
   "ashbys_2"
  ],
  "lv": 19,
  "tale": "Ashby and Ashby",
  "obj": [
   {
    "t": "kill",
    "m": "elk",
    "n": 5,
    "label": "Rimehorn Elk cleared off the spring road"
   },
   {
    "t": "collect",
    "what": "ashbys_3_1",
    "n": 1,
    "label": "Tobbin's trunk fetched"
   }
  ],
  "nodes": [
   {
    "what": "ashbys_3_1",
    "kind": "crate",
    "act": "Fetch",
    "x": 73.99,
    "z": -145.94,
    "r": 6.696,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 73.99,
   "z": -145.94,
   "r": 9.374
  },
  "offer": "I'm going up there. I'm fifty-three, I've got a bad knee, and I'm tired of being funny about it. But if I just walk in, we'll be shouting inside a minute. You've been to Kettlehearth. Isn't there some sort of a rule about the hot springs? Go on ahead and ask Mother Hesk. And get my trunk, would you? It fell off the sledge, and there are elk standing round it.",
  "prog": "Clear the elk off the Kettlehearth road, fetch Tobbin's trunk, and ask Mother Hesk about the rule of the springs.",
  "done": "It's the oldest rule we've got! Two clans fought over these springs for sixty years, until they were all too sore to go on, and they both got in on the same evening. So: no arguments in the water! If you want to shout, you have to get out, and it's FREEZING. It's kept the peace for two hundred years. Oh, bring them both! I'll sell tickets!"
 },
 {
  "id": "ashbys_4",
  "name": "The Longest Bath in the World",
  "giver": "hesk",
  "to": "mott",
  "req": [
   "ashbys_3"
  ],
  "lv": 20,
  "tale": "Ashby and Ashby",
  "obj": [
   {
    "t": "use",
    "what": "ashbys_4_0",
    "n": 3,
    "label": "Bath stones heated"
   },
   {
    "t": "talk",
    "who": "fenna",
    "n": 1,
    "label": "Speak with Fenna Birch",
    "say": "They've been in there since noon! At first they just looked at each other. Then the big one said, \"You've gone grey,\" and the other one said, \"You've gone round.\" And then they laughed so much that the bank fell in. I cut them some more firewood. I didn't want it to stop."
   }
  ],
  "nodes": [
   {
    "what": "ashbys_4_0",
    "kind": "stones",
    "act": "Heat",
    "x": 100,
    "z": -130.95,
    "r": 7.329,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": -130.95,
   "r": 10.261
  },
  "offer": "They're both in, and neither one has said a word yet. The water's getting cold, and if it gets cold, they'll get out, and then we're back to buckets and gloves! Put three hot stones in for me. Then ask Fenna how it looks. She's at the wood pile, and she's got a better view.",
  "prog": "Heat three bath stones at the hot springs, and ask Fenna Birch how the brothers are getting on.",
  "done": "Six hours! I look like a raisin. ... He doesn't want the hammer, Warden. He never did. He wanted me to ask if he wanted it. So we've cut the handle in half, and now it's no use to anybody, and we've got one half each. Oh, and it's going to say \"Ashby and Ashby\" over both the shops. He's younger, so his name goes second.",
  "item": {
   "n": "Half an Ashby Hammer",
   "k": "w",
   "r": 4,
   "l": 20,
   "d": 55
  }
 },
 {
  "id": "othervows_1",
  "name": "A Great Many Promises",
  "giver": "tull",
  "req": [
   "w_fins"
  ],
  "lv": 23,
  "tale": "Brother Tull's Small Print",
  "obj": [
   {
    "t": "collect",
    "what": "othervows_1_0",
    "n": 4,
    "label": "Promise slips found"
   }
  ],
  "nodes": [
   {
    "what": "othervows_1_0",
    "kind": "paper",
    "act": "Find",
    "x": 4,
    "z": -272,
    "r": 10.582,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "Why don't you ever say no?",
    "I've been meaning to try it. I promised somebody that I would."
   ]
  ],
  "area": {
   "x": 4,
   "z": -272,
   "r": 14.815
  },
  "offer": "I say that a lamp's a promise. People like that, so they ask me for other ones. \"Brother, promise me that you'll feed my cat.\" \"Promise me that you'll give back my spoon.\" I always say yes, and I write each one down on a slip of paper. Last night the wind took the box. There are a hundred and twelve of them, and I don't remember which ones I've kept! Please find what you can.",
  "prog": "Find Brother Tull's promise slips along the edge of the mire.",
  "done": "Four of them. Let me see. \"Give Nessa her spoon.\" \"Say good evening to the heron.\" \"Tell Elsie's father the one about the duck.\" And this one's in my own handwriting, and it only says, \"Rest.\" I don't remember writing that. I can't think when I'd have found the time."
 },
 {
  "id": "othervows_2",
  "name": "Spoon, Heron, Duck",
  "giver": "tull",
  "req": [
   "othervows_1"
  ],
  "lv": 24,
  "tale": "Brother Tull's Small Print",
  "obj": [
   {
    "t": "talk",
    "who": "nessa",
    "n": 1,
    "label": "Speak with Nessa Brack",
    "say": "My ladle! It's not a spoon, it's a LADLE. My aunt lent it to a sailor thirty years ago, and he promised it back on his deathbed. That's what I call good service. I'd like to give the man a discount, but he's dead."
   },
   {
    "t": "talk",
    "who": "elsie",
    "n": 1,
    "label": "Speak with Elsie Wain",
    "say": "He's over there, under the willow. My dad. I'll stand next to you while you do it. ... \"So the duck says, put it on my bill.\" ... He would've laughed so much. He never got to hear the end, you see. He fell asleep in the middle."
   },
   {
    "t": "kill",
    "m": "bogfin",
    "n": 5,
    "label": "Bogfin Lurkers kept off the heron"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I can't leave the lamp, so would you do three of them for me? Take Nessa her spoon. Tell Elsie's father the joke, she'll show you where he is. And the heron stands out in the pools, where the bogfins are. You only have to be polite to him. His wife used to do it.",
  "prog": "Return Nessa's spoon, tell Elsie's father a joke, and keep the Bogfin Lurkers away from the heron.",
  "done": "You did all three. ... I've been sitting here, and I've been counting, Warden. If I do two a day, I'll be finished when I'm ninety-four. If nobody asks me for anything else. And somebody asked me for something while I was counting.",
  "area": {
   "near": "nessa",
   "r": 14
  }
 },
 {
  "id": "othervows_3",
  "name": "The Fourth Slip",
  "giver": "tull",
  "to": "maudrey",
  "req": [
   "othervows_2"
  ],
  "lv": 25,
  "tale": "Brother Tull's Small Print",
  "obj": [
   {
    "t": "talk",
    "who": "cobb",
    "n": 1,
    "label": "Speak with Cobb Marsh",
    "say": "Him? He sat up with my brother for six nights. He's mended my roof, he's named two of my boats, and he once held an eel for me. I don't think that he's slept since the spring. Has anybody ever promised HIM anything? ... No. I didn't think of it either."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The one that says \"Rest\" bothers me. I must have promised it to somebody, or I wouldn't have written it down. Would you ask Cobb? He's known me the longest. If he doesn't know, then ask the Reeve. I'll just trim this wick. And that one. And then the other forty.",
  "prog": "Ask Cobb Marsh about Brother Tull's last promise, then speak with Reeve Maudrey.",
  "done": "I know who he promised it to. It was his old teacher, on her last night. She made him say it twice. And he's put it off for nineteen years, because everybody else came first. Well, I'm the Reeve of this town, and I've had enough of it. We're forty-four people, and we've got one lamp. I think that we can manage it between us.",
  "area": {
   "near": "cobb",
   "r": 14
  }
 },
 {
  "id": "othervows_4",
  "name": "The Town Keeps the Lamp",
  "giver": "maudrey",
  "to": "tull",
  "req": [
   "othervows_3"
  ],
  "lv": 25,
  "tale": "Brother Tull's Small Print",
  "obj": [
   {
    "t": "use",
    "what": "othervows_4_0",
    "n": 3,
    "label": "Lamps trimmed for Brother Tull"
   },
   {
    "t": "kill",
    "m": "sludgewisp",
    "n": 5,
    "label": "Sludge Wisps kept away from the lamps"
   }
  ],
  "nodes": [
   {
    "what": "othervows_4_0",
    "kind": "coldlamp",
    "act": "Trim",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "Everyone gets one hour. I've made a list. Nessa's got the first one, and Cobb says that he'll do two if nobody mentions it. You take the lamps out in the western pools, where the wisps are. I'll go and tell him. He'll argue, so I'm bringing his own handwriting.",
  "prog": "Trim three lamps in the western pools, and keep the Sludge Wisps away from them.",
  "done": "I slept for fourteen hours! I dreamed about absolutely nothing. It was wonderful. ... And I came out, and it was still lit. I'd always thought that if I closed my eyes, it would go out. All these years, I'd been telling people that the lamp meant they weren't alone. Nobody ever told me that it worked in both directions.",
  "item": {
   "n": "A Slip That Says \"Rest\"",
   "k": "c",
   "r": 4,
   "l": 25,
   "cr": 21,
   "rg": 16
  }
 },
 {
  "id": "firstcup_1",
  "name": "Water on the Dead Road",
  "giver": "saffa",
  "req": [
   "ds0_0"
  ],
  "lv": 31,
  "tale": "The First Cup",
  "obj": [
   {
    "t": "collect",
    "what": "firstcup_1_0",
    "n": 4,
    "label": "Full water skins examined"
   }
  ],
  "nodes": [
   {
    "what": "firstcup_1_0",
    "kind": "skin",
    "act": "Examine",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "There's a law out here that's older than Dunehold. The first cup goes to the stranger. It doesn't matter if he's a thief, and it doesn't matter if it's your last one. But somebody's gone further than the law. They leave full water skins along the dead road, every week, and they don't sign them. I don't like a mystery on my road. Look at four of them, and check for poison.",
  "prog": "Examine four of the water skins in the dunes.",
  "done": "It's clean water, and it's good leather. And each one's marked with a little cup scratched into the stopper. That's forty skins a month. Nobody gives away that much water out here. So somebody's either a saint or a smuggler, and I've only ever arrested one of those."
 },
 {
  "id": "firstcup_2",
  "name": "Someone Who Can Afford It",
  "giver": "saffa",
  "req": [
   "firstcup_1"
  ],
  "lv": 32,
  "tale": "The First Cup",
  "obj": [
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "Every caravan master has drunk from one of those, and we don't talk about it. Not because it's a secret. It's because of the shame. You only find one when you've already made a bad mistake. But I'll tell you this: the leather is from Palmwell. I know the stitching."
   },
   {
    "t": "kill",
    "m": "raider",
    "n": 6,
    "label": "Dustveil Raiders stopped from cutting the skins"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The Dustveil Raiders have started to cut them open. A traveller who's dying of thirst will pay anything, you see. So stop them for me, and ask Oren where the skins are made. He knows leather like I know trouble.",
  "prog": "Stop the Dustveil Raiders, and ask Oren Saltwhistle about the skins.",
  "done": "It's from Palmwell. Then it'll be Nadira, who keeps the well, or else it's that young fisherman. It has to be somebody good. I'll tell you who it isn't. It isn't that robber of a tinker, Yusel. He charged me for LOOKING at a rug.",
  "area": {
   "near": "oren",
   "r": 14
  }
 },
 {
  "id": "firstcup_3",
  "name": "Two Good People and a Tinker",
  "giver": "saffa",
  "to": "yusel",
  "req": [
   "firstcup_2"
  ],
  "lv": 33,
  "tale": "The First Cup",
  "obj": [
   {
    "t": "talk",
    "who": "nadira",
    "n": 1,
    "label": "Speak with Nadira Palmward",
    "say": "I wish that it was me. No. Somebody buys forty skins of water from the well each month, and pays the full price. I'm not allowed to say who. But he argues about the price every time, and then he pays double, and he says it's a mistake."
   },
   {
    "t": "talk",
    "who": "tobi",
    "n": 1,
    "label": "Speak with Tobi Ferrow",
    "say": "It's not me! I wish it was, though, people would like me more! But I see someone go out with a mule at night, past the reeds. He's got bells on his coat, and he holds on to them so that they don't ring. Who do we know with bells on his coat?"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Go to Palmwell, and ask Nadira and Tobi. Be nice about it. If it's one of them, I'd like to shake their hand. And if somebody with bells on his coat tries to sell you anything on the way, keep walking.",
  "prog": "Ask Nadira and Tobi in Palmwell about the water skins, then see who is wearing bells.",
  "done": "Bells? A lot of people wear bells. ... How much do you want, to forget it? ... You don't want money? Then you're the most dangerous customer I've ever had. Sit down. Not on that one, it's for sale.",
  "area": {
   "near": "nadira",
   "r": 14
  }
 },
 {
  "id": "firstcup_4",
  "name": "Honest Water",
  "giver": "yusel",
  "req": [
   "firstcup_3"
  ],
  "lv": 34,
  "tale": "The First Cup",
  "obj": [
   {
    "t": "use",
    "what": "firstcup_4_0",
    "n": 4,
    "label": "Water skins laid along the dead road"
   },
   {
    "t": "kill",
    "m": "sandmaw",
    "n": 1,
    "label": "Old Sandmaw"
   }
  ],
  "nodes": [
   {
    "what": "firstcup_4_0",
    "kind": "skin",
    "act": "Lay down",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "I was seven. My people left me behind on the dead road, because there were four of us children, and water for three. I walked for two days, and then I found one skin of water, hanging on a post. I never found out who had put it there. So I put one back. Then another one. And if people hear that I'm kind, they'll never pay my prices again, and THEN who pays for the water? Old Sandmaw is lying across the road now. Move him for me, and hang these up. And you've seen nothing!",
  "prog": "Defeat Old Sandmaw, and lay four water skins along the dead road.",
  "done": "All four? Good. Here's your pay. I've taken off a small fee for the bells. ... And you didn't tell Saffa? She'd have to be polite to me! We'd both hate it! ... You know, I always wondered if whoever left that first one was a good man. I like to think that he was a terrible one. It gives us all a chance.",
  "item": {
   "n": "The Stopper with a Cup on It",
   "k": "c",
   "r": 4,
   "l": 34,
   "cr": 33,
   "rg": 30
  }
 },
 {
  "id": "mending_1",
  "name": "A Very Small Stitch",
  "giver": "lin",
  "req": [
   "ds6_0"
  ],
  "lv": 37,
  "tale": "Somebody Is Mending Things",
  "obj": [
   {
    "t": "talk",
    "who": "osric",
    "n": 1,
    "label": "Speak with Osric Vane",
    "say": "Mending? In MY camp? We're soldiers. We haven't got time for that. ... What sort of a stitch was it? ... No reason. I'm only asking. Was it a neat one?"
   }
  ],
  "nodes": [],
  "asks": [
   [
    "Does it matter who it is?",
    "When everyone is polite to you and nobody's kind, it matters a lot."
   ]
  ],
  "offer": "I used to wear the sunburst, so the soldiers here don't sit with me. I understand it. But each time I tear my cloak, I find it mended in the morning, and nobody will say who did it. It isn't only mine, either. It's tents, socks, and the flag. The stitches are tiny. I'd like to thank somebody, and I don't have a great many people to thank. Would you ask Captain Vane?",
  "prog": "Ask Captain Osric Vane who is mending things in Ashcamp.",
  "done": "\"Was it a neat one?\" That's a strange thing for a captain to ask. ... I was taught to read a painted wall, Warden, and then a liar, and then a priest. I can read a captain. Let's not tell him that we've seen it. Let's give him something to mend.",
  "area": {
   "near": "osric",
   "r": 14
  }
 },
 {
  "id": "mending_2",
  "name": "Thread the Colour of Morning",
  "giver": "lin",
  "req": [
   "mending_1"
  ],
  "lv": 37,
  "tale": "Somebody Is Mending Things",
  "obj": [
   {
    "t": "collect",
    "what": "mending_2_0",
    "n": 5,
    "label": "Threads from old temple banners gathered"
   },
   {
    "t": "kill",
    "m": "cultist",
    "n": 5,
    "label": "Sunscorned Cultists kept off"
   }
  ],
  "nodes": [
   {
    "what": "mending_2_0",
    "kind": "wool",
    "act": "Gather",
    "x": -80,
    "z": 407,
    "r": 7.792,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -80,
   "z": 407,
   "r": 10.909
  },
  "offer": "He's running out of thread. The last patch was done in fishing line. There are old temple banners along the road, and nobody weaves like that any more. When I was a child in the temple, we unpicked the old ones to make new ones. We said that a prayer lasts longer than the cloth does. The cultists will object. They always do.",
  "prog": "Gather threads from the old temple banners along the temple road, and keep off the Sunscorned Cultists.",
  "done": "Gold, and red, and that blue. I'd forgotten the blue. I'll wind it onto a spool, and I'll leave it on the barrel by his tent. I won't write a note. I think that a note would make him run."
 },
 {
  "id": "mending_3",
  "name": "Steady Hands",
  "giver": "osric",
  "req": [
   "mending_2"
  ],
  "lv": 38,
  "tale": "Somebody Is Mending Things",
  "obj": [
   {
    "t": "collect",
    "what": "mending_3_0",
    "n": 4,
    "label": "Torn coats of the lost patrol brought in"
   },
   {
    "t": "kill",
    "m": "tguard",
    "n": 5,
    "label": "Temple Wardens pushed back"
   }
  ],
  "nodes": [
   {
    "what": "mending_3_0",
    "kind": "coat",
    "act": "Bring in",
    "x": -66,
    "z": 430.64,
    "r": 4.545,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -66,
   "z": 430.64,
   "r": 6.363
  },
  "offer": "All right. You know. She KNOWS. She left a whole spool! ... After the first fight at the temple, my hands started to shake. I couldn't hold a cup, and I couldn't let the men see it. My mother was a sailmaker, so I tried a needle. And they stop, when I sew. It's the only time they do. I lost a patrol in that yard. Their coats are still out there. I'd like to bring them in, and do them properly.",
  "prog": "Bring in the coats of the lost patrol from the temple yard, and push back the Temple Wardens.",
  "done": "Four coats. This one's Hale's. He was always tearing this pocket. ... I'll mend them, and they'll go home to their families. I always write the letter first, and I never know what to say. But I can say, \"Here's his coat, and it's whole.\" I can do that much."
 },
 {
  "id": "mending_4",
  "name": "A Sewing Circle of Hard Men",
  "giver": "osric",
  "to": "lin",
  "req": [
   "mending_3"
  ],
  "lv": 38,
  "tale": "Somebody Is Mending Things",
  "obj": [
   {
    "t": "talk",
    "who": "tamsa",
    "n": 1,
    "label": "Speak with Elder Tamsa",
    "say": "I saw it in a dream: eleven soldiers in a ring, each with a needle, and all of them swearing. I thought that it was a vision of war. Tell the captain that I'm very glad to be wrong. And I've got a shawl that needs doing."
   },
   {
    "t": "use",
    "what": "mending_4_1",
    "n": 1,
    "label": "The mended flag hung up"
   }
  ],
  "nodes": [
   {
    "what": "mending_4_1",
    "kind": "banner",
    "act": "Hang up",
    "x": -100,
    "z": 392.09,
    "r": 3.377,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -100,
   "z": 392.09,
   "r": 4.728
  },
  "offer": "I told the men last night. I just held up my hands, and I let them shake. Nobody laughed. Then Sergeant Dunn said, \"Mine too, sir.\" And then six more of them did. We meet after supper now. Hang up our flag for me, will you? Everybody did a piece of it. Tell Elder Tamsa that there's a chair for her. And tell Lin that there's one for her as well. It isn't at the end. It's in the middle.",
  "prog": "Hang up the mended flag in Ashcamp, invite Elder Tamsa, and then tell Lin that there is a chair for her.",
  "done": "In the middle? ... They want me to show them the gold stitch. The one from the temple. I haven't done it since I left, because I thought that it belonged to them. But a stitch doesn't belong to anybody, does it? It just holds things together. ... Excuse me, Warden. I don't want to be late. I've never been expected anywhere before.",
  "item": {
   "n": "Cloak of a Hundred Small Stitches",
   "k": "a",
   "r": 4,
   "l": 38,
   "h": 385
  }
 },
 {
  "id": "darkminutes_1",
  "name": "The Caravan That Missed the Bridge",
  "giver": "rasha",
  "req": [],
  "lv": 30,
  "tale": "Ten Dark Minutes",
  "obj": [
   {
    "t": "collect",
    "what": "darkminutes_1_0",
    "n": 4,
    "label": "Lost crates found"
   },
   {
    "t": "kill",
    "m": "jackal",
    "n": 6,
    "label": "Dunerunner Jackals driven off"
   }
  ],
  "nodes": [
   {
    "what": "darkminutes_1_0",
    "kind": "crate",
    "act": "Find",
    "x": 60,
    "z": 289.91,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "How do you miss a whole city?",
    "In the dark? Easily! It's a hole with a bridge on top!"
   ]
  ],
  "area": {
   "x": 60,
   "z": 289.91,
   "r": 13.636
  },
  "offer": "One of my caravans got lost last night, and it was in sight of this city! The big lantern was lit ten minutes late. My people walked straight past the pass in the dark, and then the jackals came. Everybody's alive. But their crates are lying all over the sand. Bring back four of them for me, and chase off the jackals!",
  "prog": "Find four lost crates in the dunes south of the pass, and drive off the Dunerunner Jackals.",
  "done": "That's four! And one of them's the crate with the good teapots, and only one's broken! Now I want to know why that lantern was late. Ten minutes is nothing if you're waiting for supper. It's a very long time if you're lost."
 },
 {
  "id": "darkminutes_2",
  "name": "Two People Who Are Never Late",
  "giver": "rasha",
  "to": "noor",
  "req": [
   "darkminutes_1"
  ],
  "lv": 30,
  "tale": "Ten Dark Minutes",
  "obj": [
   {
    "t": "talk",
    "who": "marrash",
    "n": 1,
    "label": "Speak with Marrash",
    "say": "Late? The Dial is never late! I ring the bell at sunset, and Noor lights the lamp when she hears it. That is the rule. So if the lamp was late, then ask the person with the matches. ... Why are you looking at me like that?"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Two people make the evening here. Marrash watches the Dial, and he rings the bell at sunset. Noor hears the bell, and she lights the lamp. So one of them was slow. Talk to Marrash first, he's on the Dial Terrace. Then go up to the Lamp House, and ask Noor.",
  "prog": "Ask Marrash at the Dial about the late lantern, then speak with Noor at the Lamp House.",
  "done": "I'm not late. I write down every bell and every lighting, here in this book. Look. I light it nine breaths after the bell. It's the same every night. ... So it's the bell that's late. It's a little later every week. I noticed it in spring. I didn't tell anybody. I should have.",
  "area": {
   "near": "marrash",
   "r": 14
  }
 },
 {
  "id": "darkminutes_3",
  "name": "What the Shadow Says",
  "giver": "noor",
  "to": "marrash",
  "req": [
   "darkminutes_2"
  ],
  "lv": 31,
  "tale": "Ten Dark Minutes",
  "obj": [
   {
    "t": "use",
    "what": "darkminutes_3_0",
    "n": 3,
    "label": "Hour marks checked"
   },
   {
    "t": "talk",
    "who": "dalia",
    "n": 1,
    "label": "Speak with Dalia Two-Sides",
    "say": "The bell? I can see the Dial from the bridge. The shadow goes off the last mark, and he just stands there, with his hand on the rope. Then he looks at his house, and he waits. On the one hand, it isn't my business. On the other hand, nobody should have to stand like that."
   }
  ],
  "nodes": [
   {
    "what": "darkminutes_3_0",
    "kind": "look",
    "act": "Check",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 3,
    "once": true,
    "city": "sun",
    "near": "marrash",
    "at": [
     [
      -60.6,
      -2.2
     ],
     [
      -63.4,
      3.6
     ],
     [
      -66.9,
      -1
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "marrash",
   "r": 28
  },
  "offer": "Either the Dial's wrong, or Marrash is. Would you check the hour marks for me? The last mark has to be touched by the shadow at sunset. And ask Dalia, who keeps the bridge. She stands there every evening, and she sees everything. Then go and talk to him. Be kind. I think I know what this is.",
  "prog": "Check three hour marks on the Dial, ask Dalia on the west side of the bridge what she has seen, then speak with Marrash.",
  "done": "So you've measured it. Yes. The Dial is right, and I am not. ... My wife kept the Lamp House before Noor did. I rang the bell, and she lit the lamp, and then she waved to me from up there. For thirty-one years. Now I ring the bell, and the lamp comes on, and nobody waves. And then I have to go home. So I wait a little. I didn't know that people got lost in it."
 },
 {
  "id": "darkminutes_4",
  "name": "The Time in Between",
  "giver": "marrash",
  "to": "noor",
  "req": [
   "darkminutes_3"
  ],
  "lv": 31,
  "tale": "Ten Dark Minutes",
  "obj": [
   {
    "t": "collect",
    "what": "darkminutes_4_0",
    "n": 4,
    "label": "Oil cans picked up"
   }
  ],
  "nodes": [
   {
    "what": "darkminutes_4_0",
    "kind": "can",
    "act": "Pick up",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 4,
    "once": true,
    "city": "sun",
    "near": "bebo",
    "at": [
     [
      11.4,
      10.2
     ],
     [
      13.2,
      11.8
     ],
     [
      11.2,
      12.4
     ],
     [
      14.8,
      9.8
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "bebo",
   "r": 28
  },
  "offer": "I'll ring it on time. I give you my word, and my word is punctual. But I'd like to do something for Noor as well. She carries eleven cans of oil up to that lamp every evening, all by herself. Four of today's cans are still down on the Quay. Bring them up to her. And you can tell her what I told you. I can't say it twice.",
  "prog": "Pick up four oil cans on the Quay, and bring them to Noor at the Lamp House.",
  "done": "He told you all that? ... I knew her. She taught me how to trim the wick. Tell him this. The day is his, and the night is mine. But nobody looks after the ten minutes in between. So he should ring his bell, and then come up here and help me with the oil. And tell him that I wave very badly, but I'm willing to learn.",
  "item": {
   "n": "The Lamplighter's Spare Match",
   "k": "c",
   "r": 4,
   "l": 31,
   "cr": 30,
   "rg": 27
  }
 },
 {
  "id": "bluepigeons_1",
  "name": "Somebody Has Been in My Blue",
  "giver": "ashka",
  "req": [],
  "lv": 30,
  "tale": "Blue Pigeons",
  "obj": [
   {
    "t": "collect",
    "what": "bluepigeons_1_0",
    "n": 5,
    "label": "Blue feathers picked up"
   }
  ],
  "nodes": [
   {
    "what": "bluepigeons_1_0",
    "kind": "bluefeather",
    "act": "Pick up",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 5,
    "once": true,
    "city": "sun",
    "near": "ashka",
    "at": [
     [
      -96.2,
      14.6
     ],
     [
      -94.2,
      15
     ],
     [
      -91.6,
      15.2
     ],
     [
      -89.2,
      15.8
     ],
     [
      -87.8,
      11.4
     ]
    ]
   }
  ],
  "asks": [
   [
    "Is it bad for the pigeons?",
    "No. They look wonderful. That's what makes me so angry."
   ]
  ],
  "area": {
   "near": "ashka",
   "r": 28
  },
  "offer": "I'm a dyer. I make the best blue in the desert, and it takes me nine days. Somebody's pigeons have been bathing in it. I know that it's pigeons, because there are blue feathers all over my yard. Pick some up for me. I want proof. I'm going to put it on a certain person's table, while he's eating.",
  "prog": "Pick up the blue feathers around Ashka's dye vats on the Lamp Terrace.",
  "done": "That's my blue, all right. Now look closely. The feathers are blue right down to the skin. A bird that falls in only gets wet on the outside. So these birds didn't fall in. Somebody DIPPED them."
 },
 {
  "id": "bluepigeons_2",
  "name": "A Very Calm Conversation",
  "giver": "ashka",
  "to": "bebo",
  "req": [
   "bluepigeons_1"
  ],
  "lv": 30,
  "tale": "Blue Pigeons",
  "obj": [
   {
    "t": "talk",
    "who": "pimm",
    "n": 1,
    "label": "Speak with Old Pimm",
    "say": "Bebo? He comes by here before sunrise, with a basket under his coat. The basket says \"coo\". I asked him what was in it. He said, \"Bread.\" I've sat next to this well for forty years, and I've never met bread like that."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Bebo keeps the pigeons, down on the Quay. He carries the whole city's letters with them. Ask Pimm first, by the Deep Well. He never moves, so he sees everybody who goes past. Then go to Bebo, and ask him why he's dipping birds in my work. Ask him calmly. I'd do it myself, but I wouldn't be calm.",
  "prog": "Ask Pimm at the Deep Well about Bebo, then speak with Bebo on the Quay.",
  "done": "She KNOWS? Oh no. Oh no. Is she calm? She's worse when she's calm! ... All right. Yes. I dip them. But I've got a reason! White pigeons get shot down. Blue pigeons don't. I found that out by accident, when Clementine fell into a bucket. She was the only one who came home that week.",
  "area": {
   "near": "pimm",
   "r": 14
  }
 },
 {
  "id": "bluepigeons_3",
  "name": "Who Shoots a Pigeon?",
  "giver": "bebo",
  "to": "ashka",
  "req": [
   "bluepigeons_2"
  ],
  "lv": 31,
  "tale": "Blue Pigeons",
  "obj": [
   {
    "t": "kill",
    "m": "raider",
    "n": 7,
    "label": "Dustveil Raiders defeated"
   },
   {
    "t": "collect",
    "what": "bluepigeons_3_1",
    "n": 4,
    "label": "Stolen letters recovered"
   }
  ],
  "nodes": [
   {
    "what": "bluepigeons_3_1",
    "kind": "paper",
    "act": "Get back",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "It's the Dustveil Raiders! They shoot my birds, and then they read the letters. So they know when every caravan's leaving, and which way it's going! But you can't see a blue bird against a blue sky. Beat the raiders, and get back the letters that they've stolen. Then take them to Ashka. Maybe she'll be less cross if she can see what the blue is FOR.",
  "prog": "Defeat the Dustveil Raiders, get back four stolen letters in the Red Dunes, and take them to Ashka.",
  "done": "This one's from a woman in Palmwell, to her son. This one's a caravan's whole route. ... There were thirty people in that caravan. So that's what he's been stealing my blue for. He could have ASKED. I'd have shouted, and then I'd have said yes. That's how it works with me. Everybody knows that."
 },
 {
  "id": "bluepigeons_4",
  "name": "The Right Blue",
  "giver": "ashka",
  "to": "bebo",
  "req": [
   "bluepigeons_3"
  ],
  "lv": 32,
  "tale": "Blue Pigeons",
  "obj": [
   {
    "t": "use",
    "what": "bluepigeons_4_0",
    "n": 3,
    "label": "Blue cloths hung on the perches"
   }
  ],
  "nodes": [
   {
    "what": "bluepigeons_4_0",
    "kind": "bluecloth",
    "act": "Hang up",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 3,
    "once": true,
    "city": "sun",
    "near": "bebo",
    "at": [
     [
      -5.050000000000001,
      12.049999999999999
     ],
     [
      -3.25,
      13.85
     ],
     [
      4.35,
      12.85
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "bebo",
   "r": 28
  },
  "offer": "His blue's all wrong. He only dips them once, so they come out patchy. A patchy bird looks like a very small cloud with a problem. I've mixed a proper sky blue, and it won't wash out. Hang these three cloths by his pigeon tower on the Quay. Then the birds will learn that blue means home. And tell him that Clementine needs a second coat. ... Yes, I know which one's Clementine. She visits me. Don't make a thing of it.",
  "prog": "Hang three blue cloths by the pigeon tower on the Quay, then tell Bebo that Clementine needs a second coat.",
  "done": "She made this for them? She calls them flying rats! ... And she knows Clementine? ... So THAT'S where Clementine goes on Thursdays. She always comes home fat. Warden, I think my pigeon has got two families.",
  "item": {
   "n": "Gloves of the Second Coat",
   "k": "a",
   "r": 4,
   "l": 32,
   "h": 330
  }
 },
 {
  "id": "redpane_1",
  "name": "Something Green for the Green",
  "giver": "zafir",
  "req": [],
  "lv": 31,
  "tale": "The Man Who Made the Red",
  "obj": [
   {
    "t": "loot",
    "m": "scarab",
    "item": "Green Scarab Shell",
    "n": 5,
    "ch": 0.75,
    "label": "Green scarab shells collected"
   }
  ],
  "nodes": [],
  "asks": [
   [
    "How can you tell which ones will work?",
    "How? By the ... by the colour, of course! What a funny question! Ha! Next question!"
   ]
  ],
  "offer": "Welcome, welcome! Mind your sleeves! I'm making a new window for the Lamp House, with six colours in it. For the green glass, I grind up the shells of Gilded Scarabs. Only the green ones, please. Some of them are red, and a red one would spoil the whole pot. Bring me five!",
  "prog": "Collect five green shells from the Gilded Scarabs in the desert.",
  "done": "Wonderful, five fine red ones! ... Green ones. I said green. ... I was testing you. You passed! Put them down over there, by the jar that says ... by that jar. What does it say? The writing's so small.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "redpane_2",
  "name": "On the One Hand",
  "giver": "dalia",
  "to": "zafir",
  "req": [
   "redpane_1"
  ],
  "lv": 31,
  "tale": "The Man Who Made the Red",
  "obj": [
   {
    "t": "talk",
    "who": "pimm",
    "n": 1,
    "label": "Speak with Old Pimm",
    "say": "Zafir? He sat down here last week, and he asked a little girl what colour his own coat was. She said green. He said thank you, as if she'd given him a present."
   },
   {
    "t": "talk",
    "who": "ashka",
    "n": 1,
    "label": "Speak with Ashka Blue-Hands",
    "say": "He buys his dye from me by the smell. I thought that it was a trick of the trade. ... Now that I say it out loud, nobody in the world does that."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I ordered that window for the city, and I'm worried about it. On the one hand, Zafir is the best glassblower alive. On the other hand, he sent me a red pane yesterday, and it was green. I don't want to shame him by asking. So ask Pimm at the well, and Ashka at the dye vats. Then go and see him. If he wants to tell you something, let him.",
  "prog": "Ask Pimm and Ashka what they have noticed about Zafir, then go and see him at the kilns.",
  "done": "Shut the door. ... There's no door? Then stand closer. I can't see red, and I can't see green. They're the same to me, and they always have been. I'm the most famous maker of coloured glass in the desert, and I've never seen half of it! My sister used to tell me which was which. She died in the winter. I've been guessing since then.",
  "area": {
   "near": "pimm",
   "r": 14
  }
 },
 {
  "id": "redpane_3",
  "name": "My Sister's Labels",
  "giver": "zafir",
  "req": [
   "redpane_2"
  ],
  "lv": 32,
  "tale": "The Man Who Made the Red",
  "obj": [
   {
    "t": "collect",
    "what": "redpane_3_0",
    "n": 4,
    "label": "Old labels found"
   }
  ],
  "nodes": [
   {
    "what": "redpane_3_0",
    "kind": "paper",
    "act": "Find",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 4,
    "once": true,
    "city": "sun",
    "near": "zafir",
    "at": [
     [
      63.2,
      36.2
     ],
     [
      70.6,
      38.2
     ],
     [
      69.8,
      43.9
     ],
     [
      58.8,
      42.2
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "zafir",
   "r": 28
  },
  "offer": "Amina wrote the labels for all my jars. She put the colour on each one, and something to remember it by, because I never knew what the words meant. The wind took them, the day that I left the door open. I told you that there's no door. That's why. Would you look around the kilns for them? I can't read them without my glasses. But I'd like to have them.",
  "prog": "Find four of Amina's old labels around the kilns in the Glass Quarter.",
  "done": "What do they say? \"Red. This is the smell of bread, when you're hungry.\" ... \"Green. This is the first cup of water.\" ... \"Blue. This is when they've all gone home, and it's quiet.\" ... I've been trying to see it, all this time. And she'd already told me what it looked like."
 },
 {
  "id": "redpane_4",
  "name": "How to Hear a Colour",
  "giver": "zafir",
  "to": "noor",
  "req": [
   "redpane_3"
  ],
  "lv": 32,
  "tale": "The Man Who Made the Red",
  "obj": [
   {
    "t": "use",
    "what": "redpane_4_0",
    "n": 1,
    "label": "The red pane set in"
   },
   {
    "t": "talk",
    "who": "dalia",
    "n": 1,
    "label": "Speak with Dalia Two-Sides",
    "say": "He stood on my bridge, and he tapped every pane with a spoon, and he sold each one by its right name. With his eyes shut! On the one hand, I'm speechless. On the other hand, I've ordered six more."
   }
  ],
  "nodes": [
   {
    "what": "redpane_4_0",
    "kind": "pane",
    "act": "Set in",
    "x": 0,
    "z": 0,
    "r": 0,
    "n": 1,
    "once": true,
    "city": "sun",
    "near": "noor",
    "at": [
     [
      -76,
      3.6
     ]
    ]
   }
  ],
  "asks": [],
  "area": {
   "near": "noor",
   "r": 28
  },
  "offer": "Listen! I was putting her labels back on the jars, and I tapped one of the panes with a spoon. Ting! Then I tapped another. Tong! There's gold in the red glass, and there's iron in the green. They RING differently! I've had it in my hands for forty years, and I never listened! So this one's the red. I'd bet my beard on it. Tell Dalia, set it into the window at the Lamp House, and ask Noor to light it.",
  "prog": "Tell Dalia how Zafir knows his colours now, set in the red pane by the Lamp House, then speak with Noor.",
  "done": "It's red. I've lit it, and it's as red as a coal. ... Did he tell you what it's for? Every colour in this lantern points somewhere. You can see the red side from the dead road. People who are lost out there walk towards it. So a man who can't see red has made the one red thing that everybody needs to see. ... I don't talk much, Warden. But I'm going to go down there and tell him that.",
  "item": {
   "n": "The Pane That Rang True",
   "k": "w",
   "r": 4,
   "l": 32,
   "d": 98
  }
 },
 {
  "id": "xwa_1",
  "name": "Anvil, Boots, Cheese",
  "giver": "mags",
  "req": [
   "beetles"
  ],
  "lv": 11,
  "tale": "Everything in Alphabetical Order",
  "obj": [
   {
    "t": "collect",
    "what": "xwa_1_0",
    "n": 4,
    "label": "Trails of crumbs and nails followed"
   },
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "I keep a list of everything that's been stolen. On Monday it was the anvil. On Tuesday it was all of our boots, and on Wednesday it was every wheel of cheese. I thought it was just bad luck, until I noticed the first letters. Anvil, boots, cheese. A, B, C. Warden, they're robbing us in alphabetical order!"
   }
  ],
  "nodes": [
   {
    "what": "xwa_1_0",
    "kind": "crumbs",
    "act": "Follow",
    "x": 121.43,
    "z": 36.86,
    "r": 5.714,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "How does a rat carry an anvil?",
    "It takes eleven of them. I counted the paw prints. They were all marching in a line, too, but I don't care about that. I care about who told them to take an anvil."
   ]
  ],
  "area": {
   "x": 121.43,
   "z": 36.86,
   "r": 8
  },
  "offer": "Rats have been robbing this camp every night, and something about it isn't right. I've been a ratcatcher all my life, and a normal rat grabs the nearest food and runs. These rats walked straight past a ham and stole an anvil instead. Could you follow the trails they left around camp? Then talk to Lise. She writes everything down, so she'll know exactly what's missing.",
  "prog": "Follow the trails around Pike's Camp, then ask Lise Coppervein what was taken.",
  "done": "In alphabetical order? But rats can't read! That means somebody who can read is giving them orders. And if they've already done A, B and C, then tonight they'll come for something that starts with D. What do we have that starts with D?"
 },
 {
  "id": "xwa_2",
  "name": "D",
  "giver": "mags",
  "req": [
   "xwa_1"
  ],
  "lv": 12,
  "tale": "Everything in Alphabetical Order",
  "obj": [
   {
    "t": "loot",
    "m": "bandit",
    "item": "Receipt with a paw print",
    "n": 1,
    "ch": 0.35,
    "label": "A receipt with a paw print found"
   },
   {
    "t": "kill",
    "m": "beetle",
    "n": 5,
    "label": "Ironshell Beetles cleared off the tracks"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "We're guarding everything in camp that starts with D: the drills, the dynamite and the donkey. But I also found something strange by the quarry road. There was a rat's paw print right next to a bandit's boot print, as if the two of them had stopped for a chat. I think the bandits are buying what the rats steal. Search a few of them for me, and see if you can find proof.",
  "prog": "Search the Coppercut Bandits for proof of what they are buying from the rats, and clear the beetles off the tracks.",
  "done": "It's a receipt! \"Received: one anvil and forty boots. Coming Thursday: one Dunstan. Payment in cheese. Signed, W.\" Wait, one Dunstan? That's Dunstan Pike, our foreman! The D isn't a thing at all, it's a person. Some rat who signs his name with a W has sold my boss to the bandits, and he's been paid in cheese!",
  "area": {
   "r": 14
  }
 },
 {
  "id": "xwa_3",
  "name": "Squeaks Under the Stones",
  "giver": "mags",
  "req": [
   "xwa_2"
  ],
  "lv": 12,
  "tale": "Everything in Alphabetical Order",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_squeak",
   "k_tails"
  ],
  "offer": "I know who W is. It's Whiskers, the rat who runs the thieves down in the Gnawtooth Warren. We have to stop him before he comes for Pike. I have three jobs for you down there, so take them all now and save yourself a second trip, because the place stinks. The first job is his scrappers, the rats who do the carrying. Beat eight of them and bring me their tails. The quarry pays a copper for each one.",
  "prog": "Take the western tunnel mouth into the Gnawtooth Warren. Knock down eight scrappers, and bring back their tails.",
  "done": "Eight tails, so that's eight coppers for you. With that many scrappers gone, they won't be carrying off any more anvils. Or any foremen. Now wipe your boots, please. You smell like the Warren."
 },
 {
  "id": "xwa_4",
  "name": "The Squeaking Choir",
  "giver": "mags",
  "req": [
   "xwa_2"
  ],
  "lv": 13,
  "tale": "Everything in Alphabetical Order",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_shamans",
   "k_traps"
  ],
  "offer": "The second job is the squeakers. They're little rat shamans, and their singing puts people to sleep. That's how the whole camp slept through someone stealing an anvil! Silence six of them in their den, and set six of my best traps while you're there so that no more move in. Mind your fingers. I'd like you to come back with all ten.",
  "prog": "Silence six squeakers in the Squeakers' Den, and set six traps there.",
  "done": "Listen to that. No singing at all. We'll finally wake up if somebody tries to rob us.\nI did write down the words to their song, though. \"Big Dark behind the chair, Big Dark, tell us where.\" I thought it would be funny, but it gave me a chill. Who do you think the Big Dark is?"
 },
 {
  "id": "xwa_5",
  "name": "Whiskers the Sly",
  "giver": "mags",
  "req": [
   "xwa_2"
  ],
  "lv": 13,
  "tale": "Everything in Alphabetical Order",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_whiskers"
  ],
  "offer": "The third job is Whiskers himself. He's the one who writes the lists, and he's the one who sold Pike. You'll find him in a nook at the far east end of the Warren. Be careful, because he's quick and he's mean, and he fights with a sword he stole from a sleeping knight. He has crossed plenty of things off his list, Warden. Now go and cross him off ours.",
  "prog": "Whiskers the Sly keeps his lists in a nook at the far east end of the Gnawtooth Warren.",
  "done": "You got him! Pike is safe, and you've earned that sword, even if the handle is a bit chewed. Did Whiskers have anything in his pockets? ... Oh dear. It's another list, but this isn't his handwriting. Warden, I don't think Whiskers was in charge. Somebody else was telling him what to steal."
 },
 {
  "id": "xwb_1",
  "name": "Two Fingers Lower",
  "giver": "odo",
  "req": [
   "beetles"
  ],
  "lv": 11,
  "tale": "The Drawing Under the Floor",
  "obj": [
   {
    "t": "use",
    "what": "xwb_1_0",
    "n": 4,
    "label": "Hollow spots knocked on"
   },
   {
    "t": "kill",
    "m": "beetle",
    "n": 4,
    "label": "Ironshell Beetles moved out of the way"
   }
  ],
  "nodes": [
   {
    "what": "xwb_1_0",
    "kind": "stones",
    "act": "Knock on",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "My mug slid off the table this morning, all by itself. I'm a big man, so everyone laughed and said I'd bumped it. But when I put a marble down on the quarry floor, it rolled away. This floor used to be flat, Warden. I'm the Tunnel Warden, and I think there's a hole under us. Would you knock on the stone in four places? If it's solid, it goes \"tock\". If it goes \"tuck\", come back quickly.",
  "prog": "Knock on the floor of Rustbottom Quarry in four places, and clear the beetles away.",
  "done": "It went \"tuck\" in all four places? I was hoping for at least one tock. Then it's hollow down there. We're all standing on a crust, like peas on a pie. And somebody must have dug that hole, because I didn't."
 },
 {
  "id": "xwb_2",
  "name": "A Picture of a Crown",
  "giver": "odo",
  "req": [
   "xwb_1"
  ],
  "lv": 12,
  "tale": "The Drawing Under the Floor",
  "obj": [
   {
    "t": "collect",
    "what": "xwb_2_0",
    "n": 5,
    "label": "Hollow places marked with chalk"
   },
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "Hold still, I'm joining up your dots. ... How odd. Most tunnels go toward something, but these go around something. Here are the points, and here is the band. It's a crown, Warden! Somebody is digging a crown under us, a hundred paces across. And look what's in the middle, where the big jewel would go. It's our camp."
   }
  ],
  "nodes": [
   {
    "what": "xwb_2_0",
    "kind": "chalk",
    "act": "Mark",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "Lise says that she can draw what's underneath us, if she knows where all the hollow places are. I told her that I'd rather not know. She said that isn't how surveying works. So take this chalk, walk around the quarry, and put a cross wherever it sounds wrong. Then let her draw her picture.",
  "prog": "Mark the hollow places in the quarry with chalk, then let Lise Coppervein draw them.",
  "done": "A crown, with us in the middle? Then this isn't some greedy rat who dug too far. When the last tunnel joins up, the whole camp will drop straight down, with the tents and the strongbox and all of us in our beds. That isn't a burrow, Warden. It's a trap the size of a quarry."
 },
 {
  "id": "xwb_3",
  "name": "Stop the Digging",
  "giver": "odo",
  "req": [
   "xwb_2"
  ],
  "lv": 12,
  "tale": "The Drawing Under the Floor",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_diggers",
   "k_holes"
  ],
  "offer": "By the look of Lise's drawing, we have a week before the floor falls in. I have three jobs for you in the Gnawtooth Warren, and you can do them all in one trip. The first is to stop the diggers. They work at the Dig Face, on the east side. Stop seven of them. Then stuff rubble into the five holes that come up under our beds.",
  "prog": "Stop seven tunnelers at the Dig Face in the Gnawtooth Warren, and plug five rat holes.",
  "done": "It's quiet at last. When you were gone I put my marble down again, Warden, and it stayed where it was. I've been looking at it for an hour. It's lovely."
 },
 {
  "id": "xwb_4",
  "name": "Picks and Shovels",
  "giver": "odo",
  "req": [
   "xwb_2"
  ],
  "lv": 13,
  "tale": "The Drawing Under the Floor",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_picks",
   "k_totems"
  ],
  "offer": "The second job is our tools. They're digging our grave with our own picks! There are five crates of them in that stinking cave past the larder, so bring them back up. The rats have also built little towers out of junk and bones, to mark where the crown goes. Knock five of them over. I don't hold with towers.",
  "prog": "Bring back five crates of tools from the Midden, and topple five junk totems.",
  "done": "That's every pick accounted for. One of them has tooth marks in the handle. And you found spoons, buttons, one boot, and three of my best chisels. I'd blamed my cousin for those. I'll have to write him a letter."
 },
 {
  "id": "xwb_5",
  "name": "Who Stole the Cheese?",
  "giver": "odo",
  "req": [
   "xwb_2"
  ],
  "lv": 12,
  "tale": "The Drawing Under the Floor",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_cheese"
  ],
  "offer": "The third job is a small one. All of the camp's cheese is down there, too, stacked up in a larder like a dragon's gold. The lads know now what's under their beds, and they've had a hard week. If you pass that larder, bring back six wheels. I think that would do more for them than any speech.",
  "prog": "Bring back six wheels of cheese from the Cheese Larder.",
  "done": "It's only a little nibbled. I'll cut round the tooth marks. ... The lads all want to know who drew that crown, Warden. I told them it was rats. But Lise says that whoever planned it was very good at sums, and very angry with somebody. That doesn't sound like a rat. It sounds like a mother."
 },
 {
  "id": "xba_1",
  "name": "Somebody Else's Handwriting",
  "giver": "mags",
  "req": [
   "xwa_5"
  ],
  "lv": 13,
  "tale": "The One-Toothed Letters",
  "obj": [
   {
    "t": "collect",
    "what": "xba_1_0",
    "n": 3,
    "label": "Chewed orders found by the tunnel mouths"
   },
   {
    "t": "talk",
    "who": "odo",
    "n": 1,
    "label": "Speak with Odo Brisk",
    "say": "These are orders, and they're signed with a bite, down here where the name should go. I look at teeth marks all day, on tool handles, so I know them. A grown rat leaves two teeth, always two. This one has left only one. Every order in that burrow comes from somebody with one tooth."
   }
  ],
  "nodes": [
   {
    "what": "xba_1_0",
    "kind": "paper",
    "act": "Find",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "Remember the list that Whiskers had in his pocket? It was a letter from his boss. \"You are late with the D. Do not make me come up there.\" Everyone knows that the rats have a king. But I've seen that king, and he has a full set of teeth and no thoughts at all. He can't have written this. Look around the tunnel mouths for more letters, and then show them to Odo. He knows bites.",
  "prog": "Find more orders by the tunnel mouths in the quarry, then show the bite marks to Odo.",
  "done": "Only one tooth? Then it isn't the king at all. It's his mother! Old Mother Gnash raised every rat in that hole. She put her fattest boy on a throne, and she's been giving the orders from behind it. The anvil, the boots and that great big trap were all her idea. All he does is wave."
 },
 {
  "id": "xba_2",
  "name": "Bruisers at the Gate",
  "giver": "mags",
  "req": [
   "xba_1"
  ],
  "lv": 14,
  "tale": "The One-Toothed Letters",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_bruisers",
   "k_guard"
  ],
  "offer": "So we aren't fighting a king. We're paying a visit to somebody's mother, and that's much worse. She lives in the Gilded Burrow, down the eastern tunnel. I have three jobs for you there, so take them all at once. The first is to get past her bodyguards, the bruisers and the squeakers. They're all her sons. Try not to say anything about her.",
  "prog": "Go down the eastern tunnel to the Gilded Burrow, and beat the bruisers and squeakers of the crown guard.",
  "done": "Those lads are bigger than me. They're bigger than Odo, even, and Odo is enormous. Did they really shout \"I'm telling Mum\"?"
 },
 {
  "id": "xba_3",
  "name": "The Hoarders",
  "giver": "mags",
  "req": [
   "xba_1"
  ],
  "lv": 14,
  "tale": "The One-Toothed Letters",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_hoarders"
  ],
  "offer": "The second job is the hoarders. You know that great pile of treasure they have? It isn't treasure, Warden. It's presents! She has four hundred sons down there, and every one of them is trying to be her favourite. Knock down eight of the ones who carry the gifts. When nobody calls, she'll get worried, and then she'll make mistakes.",
  "prog": "Knock down eight Gnawtooth Hoarders in the Coin Gallery and the Hoard Cellar.",
  "done": "Ha! One of them had a card on him. It says, \"To Mum. Sorry it is only a bucket.\" I've kept the bucket, but I sent the card on. I'm not a monster."
 },
 {
  "id": "xba_4",
  "name": "Old Mother Gnash",
  "giver": "mags",
  "req": [
   "xba_1"
  ],
  "lv": 14,
  "tale": "The One-Toothed Letters",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_gnash"
  ],
  "offer": "The third job is Mother Gnash herself. Her nest is off the Squeaking Shrine, in the deep western part of the Burrow. She spits like a kettle on the boil. She only has one tooth, but she's been sharpening it for sixty years. She tried to drop thirty men through a floor while they slept, so don't feel sorry for her. And don't let her tell you that you look thin.",
  "prog": "Old Mother Gnash nests off the Squeaking Shrine, west and deep in the Gilded Burrow.",
  "done": "So she's gone. She left this coat behind. It's patched together from a hundred stolen cloaks, and every patch is the best bit of the cloak. It's a very good coat, and it's far too big for her. She was making it for one of her boys. ... I didn't want to know that, Warden."
 },
 {
  "id": "xba_5",
  "name": "The Reason for the Crown",
  "giver": "mags",
  "to": "pike",
  "req": [
   "xba_2",
   "xba_3",
   "xba_4"
  ],
  "lv": 14,
  "tale": "The One-Toothed Letters",
  "obj": [
   {
    "t": "talk",
    "who": "lise",
    "n": 1,
    "label": "Speak with Lise Coppervein",
    "say": "This was pinned up over her nest? It's one of our own survey maps, and it's ten years old. \"Clear out vermin, east face. Flood tunnels.\" The foreman signed it. And somebody has drawn little rats in the corner, very carefully, with a claw. There are three hundred and six of them, and every one is crossed out."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I went to look at her nest after you'd cleared it, and I found an old map on the wall. I think it's the reason she dug that crown. I'm a ratcatcher, and I always sleep well, but I didn't sleep well last night. Take it to Lise and ask her what it is. And after that, I think you'd better show it to Pike.",
  "prog": "Show the old map to Lise Coppervein, then to Foreman Pike.",
  "done": "... That's my name. I signed that. I never read it, Warden, I sign forty things a day! \"Vermin, east face.\" I didn't know there was anybody HOME. ... She'd have killed every man in this camp, and I'd have stopped her every time. But nobody floods that side again. Do you hear me? NOBODY! Put up a sign!",
  "item": {
   "n": "One Sharp Tooth",
   "k": "c",
   "r": 3,
   "l": 14,
   "cr": 12,
   "rg": 8
  },
  "area": {
   "near": "lise",
   "r": 14
  }
 },
 {
  "id": "xbb_1",
  "name": "Property of the Harvest Play",
  "giver": "odo",
  "req": [
   "xwb_3"
  ],
  "lv": 13,
  "tale": "A Crown Three Sizes Too Big",
  "obj": [
   {
    "t": "collect",
    "what": "xbb_1_0",
    "n": 3,
    "label": "Dropped crown jewels picked up"
   },
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "Where did you get this? It's glass. I know, because my grandfather cut it. He made a crown for the Hollowmere harvest play! It's only brass, and there's a dent where the donkey sat on it. It went missing the year that I played third turnip. You aren't telling me that somebody is wearing it?"
   }
  ],
  "nodes": [
   {
    "what": "xbb_1_0",
    "kind": "relic",
    "act": "Pick up",
    "x": 144,
    "z": 12.09,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 144,
   "z": 12.09,
   "r": 13.636
  },
  "offer": "There's a king down in the Gilded Burrow, and my lads are terrified of him. They say that his crown is solid gold, and that it was forged in the deep before there were men. But this morning I found a jewel that fell off it, and there's a price on the back. See if he's dropped any more around the quarry. Then take them to Tobbin, the smith in Hollowmere. He knows metal.",
  "prog": "Pick up what the Rat King dropped around the quarry, then ask Tobbin Ashby in Hollowmere.",
  "done": "It's from a play? So the terror of the deep is wearing a costume, with a dent in it from a donkey? ... I won't tell the lads. They were so proud of being frightened of him."
 },
 {
  "id": "xbb_2",
  "name": "Chests in the Dark",
  "giver": "odo",
  "req": [
   "xbb_1"
  ],
  "lv": 14,
  "tale": "A Crown Three Sizes Too Big",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_hoard",
   "k_coins"
  ],
  "offer": "Play crown or not, he's a real thief. Last week he emptied our strongbox, and he put two of my lads in the healer's tent. I have three jobs for you in the Burrow. The first is to get our wages back. There are five stolen chests in the Hoard Cellar, with the quarry's mark on them. And the hoarders are carrying our coins. They've been bitten, but they still spend.",
  "prog": "Bring back five stolen chests from the Hoard Cellar, and six gnawed coins from the hoarders.",
  "done": "That's our mark, on all five. The coins have all been bitten to see if they're real. The rats check them better than the bank does. And there's a set of false teeth in this chest. I won't ask."
 },
 {
  "id": "xbb_3",
  "name": "Light the Deep",
  "giver": "odo",
  "req": [
   "xbb_1"
  ],
  "lv": 14,
  "tale": "A Crown Three Sizes Too Big",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_braziers"
  ],
  "offer": "The second job is to give us some light. The Rat King tells everyone that he's a giant, and in the dark he looks like one. It's all shadow and shouting. But the old miners left braziers in the chamber in front of his hall. Light five of them. I want his guards to see how big he really is.",
  "prog": "Light five braziers in the Crown Antechamber.",
  "done": "Did his guards run? Good. You have soot on your nose, by the way. Leave it. It suits you."
 },
 {
  "id": "xbb_4",
  "name": "Long Live No King",
  "giver": "odo",
  "req": [
   "xbb_1"
  ],
  "lv": 14,
  "tale": "A Crown Three Sizes Too Big",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "k_king"
  ],
  "offer": "The third job is the Rat King. His name is Gnawbert. He's as fat as a feast-day goose, and he sits on a throne of stolen junk with a cheese wheel on top. Laugh if you like, but don't let him hit you with that sceptre. It used to be the leg of a bed, and he means it.\nAnd have a look behind the throne for me. They leave the best of their loot there, in the dark, and nobody ever touches it. That isn't like rats. It looks as if they're giving it to somebody.",
  "prog": "Gnawbert sits in the Rat King's Hall, at the very end of the Gilded Burrow.",
  "done": "You did it! The king is finished, and his crown is yours. Tobbin says he doesn't want it back. He says that it \"had a better run down there than it ever did in the play\"."
 },
 {
  "id": "xbb_5",
  "name": "Third Turnip",
  "giver": "odo",
  "to": "pike",
  "req": [
   "xbb_2",
   "xbb_3",
   "xbb_4"
  ],
  "lv": 14,
  "tale": "A Crown Three Sizes Too Big",
  "obj": [
   {
    "t": "talk",
    "who": "tobbin",
    "n": 1,
    "label": "Speak with Tobbin Ashby",
    "say": "I played third turnip, and I had one line. \"Hark, the king comes!\" My grandfather was sitting in the front row. I looked at that crown he'd made, and I forgot to say it. That was forty years ago, Warden, and I still think about it. ... Would you mind putting it on? Only for a moment. Thank you. Ahem. HARK! THE KING COMES! ... Oh, that's better."
   }
  ],
  "nodes": [],
  "asks": [],
  "old": [
   "k_pike"
  ],
  "offer": "Foreman Pike will want to know that his cheese, his tools and his gold are safe. But go by way of Hollowmere first, would you? Tobbin wrote to me. He asked if he could see the crown one more time. He didn't say why, but he underlined \"please\".",
  "prog": "Show the crown to Tobbin Ashby, then tell Foreman Pike that the Rat King is gone.",
  "done": "So the Rat King wore a crown from a PLAY? I had men who wouldn't go to the privy alone! ... I'd have paid good money to see it. The quarry owes you, Warden, and I pay my debts. Here."
 },
 {
  "id": "xta_1",
  "name": "They Were Not Attacking",
  "giver": "hulda",
  "req": [],
  "lv": 19,
  "tale": "What the Hulks Are Running From",
  "obj": [
   {
    "t": "kill",
    "m": "snowhulk",
    "n": 4,
    "label": "Snowhulks stopped on the white hills"
   },
   {
    "t": "collect",
    "what": "xta_1_1",
    "n": 3,
    "label": "Claw marks looked at"
   }
  ],
  "nodes": [
   {
    "what": "xta_1_1",
    "kind": "stones",
    "act": "Look at",
    "x": 72.91,
    "z": -107.91,
    "r": 7.792,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "rf_rumble"
  ],
  "area": {
   "x": 72.91,
   "z": -107.91,
   "r": 10.909
  },
  "offer": "Everybody says that the hulks have gone mad and that they're attacking the road. I've hunted hulks since I was nine, and I don't believe it. They come down off the mountain at a dead run, straight past our goats, and they don't even stop to eat. They aren't attacking, Warden. They're running away. Stop the ones you must, and then look at the rocks up there for marks. I want to know what frightened them.",
  "prog": "Stop four Snowhulks on the white hills south of Kettlehearth, and look for claw marks on the stones.",
  "done": "Those aren't claw marks. They were scraped with tusks, in rows, and that means a border. Somebody has marked the whole mountain as his own, and whatever won't kneel to him gets chased off. Only one people does that, and it's trolls. But they only do it for a king, Warden, and they haven't had a king in forty winters."
 },
 {
  "id": "xta_2",
  "name": "Wood for the King",
  "giver": "hulda",
  "req": [
   "xta_1"
  ],
  "lv": 20,
  "tale": "What the Hulks Are Running From",
  "obj": [
   {
    "t": "loot",
    "m": "frostweb",
    "item": "Silk-wrapped axe head",
    "n": 5,
    "ch": 0.6,
    "label": "Woodcutters' axe heads cut out of the webs"
   },
   {
    "t": "talk",
    "who": "fenna",
    "n": 1,
    "label": "Speak with Fenna Birch",
    "say": "That's Per's axe, and that one is Little Anna's. Eleven woodcutters are missing from my camp, and I thought the cold had taken them. But look at the edges. They're blunt, and wood doesn't do that. That comes from cutting ice! Somebody has them down there chopping ice, day and night. What does anybody want with that much ice?"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "People have been going missing from Whitepine, and I think the trolls have them. The big spiders clean up behind the trolls, so whatever got dropped will be stuck in their webs. It isn't a nice job, but cut out what you find. Then show it to Fenna Birch in Whitepine. She'll know who it belonged to.",
  "prog": "Cut what is left out of the webs of the Shiverweb Spinners, and show it to Fenna Birch at Whitepine.",
  "done": "They're cutting ice for a crown. My old mother had a rhyme about it. \"When the troll king wears the winter, no fire burns by dawn.\" If he puts it on, every hearth on this mountain goes out at the same moment, Warden. His name is Grimrime. He drove the beasts down on us so that we'd all be too busy to look up.",
  "area": {
   "near": "fenna",
   "r": 14
  }
 },
 {
  "id": "xta_3",
  "name": "Knocking on the Door",
  "giver": "hulda",
  "req": [
   "xta_2"
  ],
  "lv": 21,
  "tale": "What the Hulks Are Running From",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_door",
   "rf_thaw",
   "rf_guard",
   "rf_left"
  ],
  "offer": "We have to go in before he puts that crown on. I have four jobs for you in Rimefang Hollow. Take them all now, because I wouldn't want to walk past those doors twice. The first is his guard. They stand in the Icicle Hall and the Great Thaw, and in the passage up to his throne. Thin them out, or they'll be behind you the whole way.",
  "prog": "Enter Rimefang Hollow in the foot of the eastern mountain, and fight your way through Grimrime's guard.",
  "done": "That hollow hasn't had such a fright in years. And did you know that two of the woodcutters walked out behind you? Little Anna is six foot four. She has asked for her axe back."
 },
 {
  "id": "xta_4",
  "name": "Bath Time",
  "giver": "hulda",
  "req": [
   "xta_2"
  ],
  "lv": 21,
  "tale": "What the Hulks Are Running From",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_pools",
   "rf_spears",
   "rf_warm",
   "rf_wisps",
   "rf_wisps2"
  ],
  "offer": "The second job is on the east side. There are hot springs there, and the spearthrowers bathe in them. I don't want to talk about how I know. Get rid of them, and bring me some of those spears that never melt. Then put out the cold little lights that drift about, and light the old braziers. When our woodcutters come out, they'll need somewhere to get warm.",
  "prog": "Clear the Steaming Pools: spearthrowers, their spears, and the glacial wisps. Then light the braziers.",
  "done": "Ha! Bath time is over. And look at this spearhead. It wasn't frozen into that shape. Somebody carved it, and only a woodcutter carves like that. It's Per! He's been scratching his initials into the trolls' own spears, the cheeky devil."
 },
 {
  "id": "xta_5",
  "name": "The Shamans' Song",
  "giver": "hulda",
  "req": [
   "xta_2"
  ],
  "lv": 22,
  "tale": "What the Hulks Are Running From",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_shamans",
   "rf_fetish",
   "rf_totems"
  ],
  "offer": "The third job is the shamans, in the grotto to the east. When they sing, the cold gets worse. I used to hear it at night when I was small, and I thought it was the wind. Stop six of them, bring me the little dolls they carry, and break their totems. I've wanted to break something of theirs for a very long time.",
  "prog": "Stop the shamans in the Shaman's Grotto, take five frost fetishes, and break four ice totems.",
  "done": "The singing has stopped. Listen, you can hear the water dripping again.\nI understood a few of the words. They were singing the lights out. They think that there's a king under their king, and that he'll come when the last fire dies."
 },
 {
  "id": "xta_6",
  "name": "Grimrime, the Troll King",
  "giver": "hulda",
  "req": [
   "xta_2"
  ],
  "lv": 23,
  "tale": "What the Hulks Are Running From",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_grimrime",
   "rf_crown"
  ],
  "offer": "The last job is Grimrime himself. He's twice the size of the others, and when he's hurt he calls them to him. The pieces of the crown are lying around his throne. Steal five of them, so that nobody can finish it, and then finish him. When he raises that blade, watch for the red ring on the ground.\nBut why would a troll want every fire on a mountain to go out? Trolls like a hot dinner. Somebody has been talking to him.",
  "prog": "Steal the pieces of the ice crown, and defeat Grimrime on his throne at the far end of Rimefang Hollow.",
  "done": "The Troll King is dead? I knew it the moment I saw you walk into camp. Take his blade. Eleven woodcutters cut that ice, Warden, and nine of them are sitting in my hall, eating me out of house and home. Nine! I'd already dug eleven graves."
 },
 {
  "id": "xta_7",
  "name": "Word to the Crypts",
  "giver": "hulda",
  "to": "ysmay",
  "req": [
   "xta_3",
   "xta_4",
   "xta_5",
   "xta_6"
  ],
  "lv": 23,
  "tale": "What the Hulks Are Running From",
  "obj": [
   {
    "t": "talk",
    "who": "fenna",
    "n": 1,
    "label": "Speak with Fenna Birch",
    "say": "They're back! Nine of them came home, and we've buried the other two under their own names. Per hasn't stopped carving. He's done a bear, a goat and a very rude troll. And he told me something, Warden. Grimrime got his orders from the west. They came in a letter on good paper, and it smelled of wine."
   }
  ],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_word"
  ],
  "offer": "Go and see Fenna for me. She wants to thank you, and she'll cry, so be ready for that. Her woodcutters overheard something down there, too. Find out what it was, and take it west to Sister Ysmay at the old crypts. She's one of the last Night Lanterns who still keeps a post alone. Her lantern has gone out, and I don't think that's a coincidence.",
  "prog": "Speak with Fenna Birch at Whitepine, then travel west to Sister Ysmay at the Duskwine Crypts.",
  "done": "A letter that smelled of wine? \"Dear neighbour, when your mountain is dark and my door is open, let us dine.\" Yes. I know who writes like that, and he lives behind the door that I am supposed to guard. I need someone who is not afraid of the dark, Warden. I believe that you are just who I need."
 },
 {
  "id": "xtb_1",
  "name": "An Old Camp",
  "giver": "bjarn",
  "req": [],
  "lv": 19,
  "tale": "Five Bowls",
  "obj": [
   {
    "t": "collect",
    "what": "xtb_1_0",
    "n": 5,
    "label": "Bowls dug out of the snow"
   },
   {
    "t": "kill",
    "m": "snowhulk",
    "n": 3,
    "label": "Snowhulks kept off the old camp"
   }
  ],
  "nodes": [
   {
    "what": "xtb_1_0",
    "kind": "relic",
    "act": "Dig out",
    "x": 72.91,
    "z": -107.91,
    "r": 7.792,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 72.91,
   "z": -107.91,
   "r": 10.909
  },
  "offer": "There was a camp up on the white hills once. They were traders, a family, and they were good people. I was meant to stand watch for them that week, and I was... late. When I got there, I found only snow, and one very big set of footprints. That was forty winters ago, and I never went back to dig. It's my knees, you know. Would you go? You should find five bowls. They always set out five.",
  "prog": "Dig in the snow on the white hills south of Kettlehearth for what is left of an old camp.",
  "done": "Four, five. Yes. That's the father, the mother, two uncles, and the old fellow with the fiddle. And what's this? It's a piece of wood with little ducks carved on it. That's from a cradle. No. No, there was no cradle. ... If there was one, it was empty. Leave it, Warden. I said LEAVE it."
 },
 {
  "id": "xtb_2",
  "name": "The Collector",
  "giver": "bjarn",
  "req": [
   "xtb_1"
  ],
  "lv": 20,
  "tale": "Five Bowls",
  "obj": [
   {
    "t": "collect",
    "what": "xtb_2_0",
    "n": 4,
    "label": "Troll marks by the road copied"
   },
   {
    "t": "talk",
    "who": "garrow",
    "n": 1,
    "label": "Speak with Garrow Flint",
    "say": "I can read a bit of troll. It's mostly numbers and insults. This one is Hoarjaw's mark, an old jaw with a line under it. After that he scratches one stroke for every camp he has pulled down. Hold up the lamp. ... It goes right round the stone, Warden, and then round the next one. My uncle's camp is on there. He's the reason that nobody lives between here and the gate."
   }
  ],
  "nodes": [
   {
    "what": "xtb_2_0",
    "kind": "rune",
    "act": "Copy",
    "x": 73.99,
    "z": -145.94,
    "r": 6.696,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 73.99,
   "z": -145.94,
   "r": 9.374
  },
  "offer": "The troll who did it is called Old Hoarjaw. Everyone thinks he's only a story that I tell, about my missing fingers. But he's real, and he leaves marks on the stones along the road. I've never had the stomach to find out what they say. Copy them down and show them to Garrow Flint. He can read them. And don't tell me the number.",
  "prog": "Copy the troll marks along the Kettlehearth road, then have Garrow Flint read them.",
  "done": "I asked you not to tell me the number, and now you're standing there with a face like a church. Is it that many? ... I've been telling jokes about that troll for forty years, Warden. You joke about a thing so that you don't have to go and look at it. Right. I'm done joking. Hand me my boots."
 },
 {
  "id": "xtb_3",
  "name": "The Frozen Larder",
  "giver": "bjarn",
  "req": [
   "xtb_2"
  ],
  "lv": 21,
  "tale": "Five Bowls",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_larder",
   "rf_tusks",
   "rf_pass"
  ],
  "offer": "Hulda says that I'm too old to come with you. So I have four jobs for you in Rimefang Hollow, and I'll sit here and be useless. The first one is the Frozen Larder, west of the first hall. The trolls keep everything there that they've carried off. Bring back whatever still belongs to somebody. And bring me tusks and troll hair, as proof. When I say things these days, people have stopped believing me.",
  "prog": "Bring back stolen supplies from the Frozen Larder in Rimefang Hollow, with tusks and troll hair as proof.",
  "done": "I'll see that it all gets home. ... There's a fiddle in here. Look, the strings are gone, but it's... I know this fiddle, Warden. I used to dance to it. I'll keep hold of that one, if it's all the same to you."
 },
 {
  "id": "xtb_4",
  "name": "Things That Crawl",
  "giver": "bjarn",
  "req": [
   "xtb_2"
  ],
  "lv": 21,
  "tale": "Five Bowls",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_crawlers",
   "rf_silk",
   "rf_drift",
   "rf_eggs"
  ],
  "offer": "The second job is his pets. Old Hoarjaw keeps great pale spiders. They follow him about and finish whatever he leaves, and hundreds of them are nesting in the Bone Drift. Kill eight, smash their nests, and bring me the silk. It's stronger than rope. I'd like to make something nice out of something horrible. That's all I'm good for these days.",
  "prog": "Kill the Rime Crawlers in Rimefang Hollow, smash six nests in the Bone Drift, and gather frosted silk.",
  "done": "That's the nastiest job I ever gave to anyone, and you did it without a word. Here. I've made you a charm out of the silk. I was up all night with it. I don't sleep well when things are going right."
 },
 {
  "id": "xtb_5",
  "name": "Scratches in the Ice",
  "giver": "bjarn",
  "req": [
   "xtb_2"
  ],
  "lv": 21,
  "tale": "Five Bowls",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_runes"
  ],
  "offer": "The third job is a strange one. Trolls keep count. When they pull down a camp, they write on a stone what they took from it. There are loose stones like that in the Great Thaw, so bring me six. I know what Hoarjaw took from my camp. I'd like to see whether he wrote down anything that he didn't get.",
  "prog": "Gather six troll rune stones from the Great Thaw.",
  "done": "Hm. Most of this is only counting. It's so many days until some crowning, and you'd better tell Hulda about that. But look at this old one. \"Five taken. One small one, gone. Tracks of a man, going down.\" ... So he counted it, too. Well. That's that, then. Never you mind what it means."
 },
 {
  "id": "xtb_6",
  "name": "Old Hoarjaw",
  "giver": "bjarn",
  "req": [
   "xtb_2"
  ],
  "lv": 22,
  "tale": "Five Bowls",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "rf_hoarjaw"
  ],
  "offer": "The last job is Old Hoarjaw. He's in the Bone Drift, north-west of the Great Thaw. He's slow now, but he still hits like a falling tree. In every tavern from here to the gate I've said that I'd do it myself one day. I never will. So tell him that you come from the camp with the five bowls. He won't know what you mean. Say it anyway.",
  "prog": "Old Hoarjaw lives in the Bone Drift, in the north-west of Rimefang Hollow.",
  "done": "You said it to him, about the five bowls? ... I've waited forty winters to hear that. Thank you, friend. Truly. And if Hulda asks you about a cradle, you didn't see one. She asks a lot of questions, that girl. She always has."
 },
 {
  "id": "xca_1",
  "name": "Dinner Is at Midnight",
  "giver": "doran",
  "req": [],
  "lv": 21,
  "tale": "The Pleasure of Your Company",
  "obj": [
   {
    "t": "collect",
    "what": "xca_1_0",
    "n": 4,
    "label": "Perfumed invitations found"
   },
   {
    "t": "kill",
    "m": "wight",
    "n": 4,
    "label": "Barrow Wights laid down"
   }
  ],
  "nodes": [
   {
    "what": "xca_1_0",
    "kind": "paper",
    "act": "Collect",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [
   [
    "What happens if you read one?",
    "You feel that it would be rude not to go."
   ]
  ],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "People here have been getting letters. They're on good paper, with a little perfume, and they say, \"Lord Casimir Vael requests the pleasure of your company at dinner.\" And then the people go, Warden! They walk over a mountain in the snow, in their nightclothes, smiling, and they don't come back. Casimir is a vampire, and I've hunted him for eleven years. More of his letters have blown into the snow by the Hushbarrows. Find them before somebody reads them.",
  "prog": "Find the invitations blown into the snow around the Hushbarrows. Try not to read them.",
  "done": "There are four more here. One is to a baker, one is to a midwife, and one is to \"the tall boy at the mill\". And look, each one is in a different hand. He doesn't write them himself, Warden. He makes his guests write them, to the people who miss them. That's why everybody goes."
 },
 {
  "id": "xca_2",
  "name": "In Her Own Hand",
  "giver": "doran",
  "req": [
   "xca_1"
  ],
  "lv": 22,
  "tale": "The Pleasure of Your Company",
  "obj": [
   {
    "t": "loot",
    "m": "zealot",
    "item": "Undelivered letter",
    "n": 1,
    "ch": 0.35,
    "label": "An undelivered letter found"
   },
   {
    "t": "talk",
    "who": "ylva",
    "n": 1,
    "label": "Speak with Keeper Ylva",
    "say": "He wants me to read it to you, because he can't bear to do it himself? Give it here. \"My dearest Doran. It is warm here, and there is music. You always worked too hard. I have kept your chair. Come and have dinner. Your Elspeth.\" ... Oh, my dear. Who is Elspeth? No. I can see who Elspeth is."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "There's a letter for me as well. I know there is. In eleven years he has never sent it, and I think he's been saving it up. The Rimecult carries his post, because they'll do anything for a warm drink, so one of the zealots will have it. Find it. But don't give it to me, Warden. I mean that. If I read it, I'll go. Take it to Ylva at the barrows, and tell me only who wrote it.",
  "prog": "Find the letter meant for Doran on a Rimecult Zealot, then take it to Keeper Ylva at the Hushbarrows.",
  "done": "It was Elspeth, wasn't it? You needn't say anything. She was the midwife in our village, and she was my wife. One night she got a letter from her dead sister, and she put on her good shoes and went. I didn't become a hunter to rid the world of evil, Warden. I only wanted to find out where she was having dinner.",
  "area": {
   "near": "ylva",
   "r": 14
  }
 },
 {
  "id": "xca_3",
  "name": "The Thralls at the Door",
  "giver": "doran",
  "req": [
   "xca_2"
  ],
  "lv": 22,
  "tale": "The Pleasure of Your Company",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_thralls",
   "dw_collars",
   "dw_dust"
  ],
  "offer": "We'll accept his invitation. You'll go in, and I'll hold the door, so that nothing gets out behind you. I have four jobs for you in the Duskwine Crypts. I'll give you all of them now, because I can't talk about this twice. The first is his guests. They stand in the first hall with collars round their necks, and nothing can bring them back. I've been trying to find a way for eleven years. Be quick with them, and bring me the collars.",
  "prog": "Lay eight Duskwine Thralls to rest in the Hall of Candles, and bring back their collars.",
  "done": "It was a mercy, what you did. ... There are names inside these collars. I never knew that. He made them wear their own names on the inside, where only they could feel it. Let me have a moment with these, Warden."
 },
 {
  "id": "xca_4",
  "name": "The Frozen Cellars",
  "giver": "doran",
  "req": [
   "xca_2"
  ],
  "lv": 23,
  "tale": "The Pleasure of Your Company",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_cellars",
   "dw_fangs",
   "dw_silk",
   "dw_wine"
  ],
  "offer": "The second job is his kitchen. The young vampires sleep in the wine cellars, in barrels full of ice. Wake them up the hard way, and bring me their fangs. Then break the barrels and let them run out, because that was never wine. And bring me some of the red silk they wear. Somebody is selling it to them, and I'd like to know who.",
  "prog": "Kill the vampires in the Frozen Cellars, take fangs and crimson silk, and spill five barrels.",
  "done": "That's seven fewer of them, and the rest can go thirsty. And this silk comes from the desert, in the far south. So a dead man has had his own tailor for two hundred years. I can't even get one to answer my letters."
 },
 {
  "id": "xca_5",
  "name": "Gallery of Masks",
  "giver": "doran",
  "req": [
   "xca_2"
  ],
  "lv": 23,
  "tale": "The Pleasure of Your Company",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_masks",
   "dw_ossuary",
   "dw_eyes"
  ],
  "offer": "The third job is his eyes. There's a gallery down there with a mask on the wall for every vampire who ever slept in the crypt. Stone gargoyles keep watch over it, and I think he can see out of them. Break them, and bring me the eyes. I don't want him to see you coming. I want him to think that his guest is late.",
  "prog": "Destroy the Crypt Gargoyles that watch over the Ossuary and the Gallery of Masks, and take their eyes.",
  "done": "You make breaking gargoyles look easy. ... Tell me one thing. Was there an empty nail on that wall, with a name card under it? Ah. No, don't tell me the name. I'd rather not know whether it was hers or mine."
 },
 {
  "id": "xca_6",
  "name": "Lord Casimir Vael",
  "giver": "doran",
  "req": [
   "xca_2"
  ],
  "lv": 24,
  "tale": "The Pleasure of Your Company",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_casimir",
   "dw_garnets"
  ],
  "offer": "The last job is our host. Lord Casimir walks the gallery every night. His blood mages feed him through pieces of garnet, so take those from them first. Then go up and give him my regrets. And there's one thing I don't understand. On the night the lantern at the door went out, he was the first one up the stairs, and he was already dressed for dinner. It's as if somebody had told him the hour.",
  "prog": "Take garnet shards from the blood mages, then find Lord Casimir Vael in the Gallery of Masks.",
  "done": "Casimir is dust? Good. Did he have anything on him? ... It's a note. \"The lamp will be out by midnight. I ask only that your people sleep, and trouble no one.\" It's signed with a little half moon.\nSo somebody put that lantern out for him, and they thought they were doing a kindness. Ysmay will want to hear this."
 },
 {
  "id": "xca_7",
  "name": "A Chair for Elspeth",
  "giver": "doran",
  "req": [
   "xca_3",
   "xca_4",
   "xca_5",
   "xca_6"
  ],
  "lv": 24,
  "tale": "The Pleasure of Your Company",
  "obj": [
   {
    "t": "collect",
    "what": "xca_7_0",
    "n": 4,
    "label": "Winter flowers gathered at the barrows"
   },
   {
    "t": "talk",
    "who": "ylva",
    "n": 1,
    "label": "Speak with Keeper Ylva",
    "say": "I have a place for them, in the third row, out of the wind. It has a view. There are twenty-two names in those collars, and I've read out every one. He only asked me about the one. She was there, Warden. She was in the first hall. Tell him that it was quick, and that she had her good shoes on. You needn't say any more than that."
   }
  ],
  "nodes": [
   {
    "what": "xca_7_0",
    "kind": "flower",
    "act": "Gather",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "I was going to go on hunting, because there's always another one. But last night I put those twenty-two collars on my table, and then I noticed that I'd cooked for two. I'd like them all to be buried properly. Take them to Ylva, and ask her if there's any room at the barrows. And would you pick some flowers up there? Anything that grows will do. Elspeth wasn't particular.",
  "prog": "Gather winter flowers at the Hushbarrows, and ask Keeper Ylva to find a place for the thralls.",
  "done": "She had her good shoes on. ... Yes, she would have. Thank you. Sit down, Warden. It's only stew, and I'm a dreadful cook. She always used to say so. There. That's dinner. That's all I ever wanted out of it.",
  "item": {
   "n": "Doran's Regrets",
   "k": "w",
   "r": 4,
   "l": 24,
   "d": 68
  }
 },
 {
  "id": "xcb_1",
  "name": "Footprints Both Ways",
  "giver": "ysmay",
  "req": [],
  "lv": 21,
  "tale": "The Sister Behind the Seal",
  "obj": [
   {
    "t": "kill",
    "m": "wight",
    "n": 5,
    "label": "Barrow Wights stopped on the way to the crypt"
   },
   {
    "t": "use",
    "what": "xcb_1_1",
    "n": 3,
    "label": "Grave lamps tried"
   }
  ],
  "nodes": [
   {
    "what": "xcb_1_1",
    "kind": "coldlamp",
    "act": "Try to light",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dw_lantern"
  ],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "Two hundred years ago the vampires were sealed up in the Duskwine Crypts, and my Order set a lantern at the door to burn forever. Last month it went out. Now there are footprints in the snow every morning. They lead out of the crypt, and then they lead back in.\nAnd miles away, in the Hushbarrows, the dead have started to get up, and all of them walk in this direction. Something here is calling them. Stop the ones you meet. Then try to light three of the grave lamps up there, and tell me whether they burn.",
  "prog": "Stop the Barrow Wights in the Hushbarrows, and try to light three of the grave lamps.",
  "done": "Not one of them would light? Then it is not the wind. Something is awake that does not like lamps. And dead kings would only get out of bed for somebody of higher rank. It must be the Countess, Warden. Velmira is awake, and they are coming to bow to her."
 },
 {
  "id": "xcb_2",
  "name": "Isaura",
  "giver": "ysmay",
  "req": [
   "xcb_1"
  ],
  "lv": 22,
  "tale": "The Sister Behind the Seal",
  "obj": [
   {
    "t": "collect",
    "what": "xcb_2_0",
    "n": 4,
    "label": "Old family stones read"
   },
   {
    "t": "talk",
    "who": "ylva",
    "n": 1,
    "label": "Speak with Keeper Ylva",
    "say": "The Vael family? They're here, in the good corner. There ought to be two daughters. Velmira has the big stone, and that grave is empty, of course. Then there's a little one with moss on it. It says, \"Isaura. She stayed.\" But it doesn't say where she stayed, and it's empty as well. I've kept these graves for fifty years, Warden, and I always thought that somebody had just been careless."
   }
  ],
  "nodes": [
   {
    "what": "xcb_2_0",
    "kind": "stones",
    "act": "Read",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "I must close that crypt again, and I do not know how they did it the first time. My Order's book says only that it was sealed \"by a Night Lantern, aided by one of the household\". It does not give a name. We were in a hurry. We always seem to have been in a hurry. The Countess's family is buried up at the barrows. Would you read their stones, and ask Ylva who might have helped us?",
  "prog": "Read the old stones of the Vael family in the Hushbarrows, then ask Keeper Ylva about them.",
  "done": "\"She stayed.\" Oh. Oh, I see. Those seals cannot be closed from outside. Somebody has to stand in the middle of them. The Countess had been feeding on this valley for years, and it was her own little sister who called us for help. She went down there with a lamp, and she told us to shut the door. We never wrote down her name. I have polished that lantern every day of my life, Warden, and I never knew."
 },
 {
  "id": "xcb_3",
  "name": "Names in the Bone",
  "giver": "ysmay",
  "req": [
   "xcb_2"
  ],
  "lv": 23,
  "tale": "The Sister Behind the Seal",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_names",
   "dw_bones"
  ],
  "offer": "I will not seal that door again. Nobody else is going to be left behind it. This time we will finish it. There are four things to do in the crypts, and I will tell you them all here, in the daylight. The first is for the dead. The vampires threw them out of their places in the ossuary and tore off their names. Put five of them back, and bring me the plaques. If one of them says \"Isaura\", bring me that one first.",
  "prog": "Restore five bone niches in the Ossuary, and recover six burial plaques.",
  "done": "Every one of these was somebody. No, she is not among them. I did not think that she would be. But it is quieter down there now. I can hear it from here."
 },
 {
  "id": "xcb_4",
  "name": "Rekindle the Light",
  "giver": "ysmay",
  "req": [
   "xcb_2"
  ],
  "lv": 23,
  "tale": "The Sister Behind the Seal",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_candles",
   "dw_seals",
   "dw_bats",
   "dw_nave",
   "dw_last"
  ],
  "offer": "The second thing is light. There are old lantern shrines in the first hall. Light them, so that you have something at your back. Then clear the bats and the guards out of the nave. You will find four seals on the floor there, and you must mend them, so that nothing else can come up. Somebody will be lying in the middle, between the seals. Please do not step over her.",
  "prog": "Light the shrines in the Hall of Candles. In the Moonless Nave, clear the Countess's guard and restore the four seals.",
  "done": "I felt that from up here. And there was somebody? ... She had a small lamp, and her hand was still around it? The oil must have run out in the first week, two hundred years ago, and she held on to it anyway.\nIn our shrines we always hang two lamps, one bright and one with its shutters closed. I have often wondered why. I thought that one was a spare."
 },
 {
  "id": "xcb_5",
  "name": "The Blood Chapel",
  "giver": "ysmay",
  "req": [
   "xcb_2"
  ],
  "lv": 23,
  "tale": "The Sister Behind the Seal",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_chapel",
   "dw_pages",
   "dw_altar"
  ],
  "offer": "The third thing is the chapel, north of the ossuary. The blood mages hold their rites there. They are the clever ones, and they are the reason that the graves are stirring from here to the gate. Kill six of them, and bring me the pages of their book. Then pour lantern oil on their altars, and light it. Fire cleans everything.",
  "prog": "Kill the blood mages in the Blood Chapel, take five pages, and cleanse the four altars.",
  "done": "Oh. Oh, no. They have not been hiding down there. They have been waiting for their Countess to wake. And listen to this. \"The one with no hands has promised us that the door will open. It needs only a friend among the lamps.\"\nA friend among the lamps, Warden. That means one of us."
 },
 {
  "id": "xcb_6",
  "name": "Countess Velmira",
  "giver": "ysmay",
  "req": [
   "xcb_2"
  ],
  "lv": 24,
  "tale": "The Sister Behind the Seal",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dw_velmira",
   "dw_rest"
  ],
  "offer": "The last thing is the Countess. She sits at the far end of her court. When she is hurt, she will call every bat in the crypt, and when she spreads her cloak, you must watch for the red ring. She drank this valley dry. Then she let her sister be buried alive, and I am told that she has never once asked where Isaura went. You might tell her. Afterwards, bring out her ashes, so that the daylight can have them.",
  "prog": "Defeat Countess Velmira in the Countess's Court, and gather five handfuls of vampire ash.",
  "done": "She is gone, truly gone. And the lantern at the door has lit again, all by itself. I think that the crypt can rest at last.\nWhen it lit, I saw all the shadows in the snow turn round and look at it. They were not angry. It was only the way that you look up when somebody comes in."
 },
 {
  "id": "xcb_7",
  "name": "She Came Out",
  "giver": "ysmay",
  "to": "ylva",
  "req": [
   "xcb_3",
   "xcb_4",
   "xcb_5",
   "xcb_6"
  ],
  "lv": 24,
  "tale": "The Sister Behind the Seal",
  "obj": [
   {
    "t": "use",
    "what": "xcb_7_0",
    "n": 1,
    "label": "A small grave dug in the good corner"
   }
  ],
  "nodes": [
   {
    "what": "xcb_7_0",
    "kind": "mound",
    "act": "Dig",
    "x": -128,
    "z": -142.09,
    "r": 9.74,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -128,
   "z": -142.09,
   "r": 13.636
  },
  "offer": "I carried Isaura up the stairs myself. She weighs nothing at all. I have her lamp, too. It is very old, and it has two shutters. I would like her to lie up at the Hushbarrows, under her own name, facing the sunrise. Would you dig the grave? I would do it, but I do not want to put her down yet. And then please tell Ylva that the stone is wrong.",
  "prog": "Dig a grave in the good corner of the Hushbarrows, then speak with Keeper Ylva.",
  "done": "It's wrong? I should think it is! \"She stayed.\" Give me the chisel. ... There. \"She stayed. Then she came out.\" I've put the Countess's big stone face down, by the way. She can manage without. I'm fifty years behind with my weeding, and I have no room for rude people.",
  "item": {
   "n": "Isaura's Two-Shuttered Lamp",
   "k": "c",
   "r": 4,
   "l": 24,
   "cr": 20,
   "rg": 15
  }
 },
 {
  "id": "xra_1",
  "name": "Tied with a Bow",
  "giver": "iska",
  "req": [],
  "lv": 23,
  "tale": "The Witch's Shopping List",
  "obj": [
   {
    "t": "collect",
    "what": "xra_1_0",
    "n": 4,
    "label": "Small graves looked at"
   },
   {
    "t": "loot",
    "m": "mudbeetle",
    "item": "Knotted kitchen string",
    "n": 4,
    "ch": 0.6,
    "label": "Knotted kitchen strings"
   }
  ],
  "nodes": [
   {
    "what": "xra_1_0",
    "kind": "mound",
    "act": "Look at",
    "x": -108,
    "z": -405,
    "r": 11.429,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -108,
   "z": -405,
   "r": 16.001
  },
  "offer": "I found a dead otter this morning, and somebody had buried it, with a little cross of twigs. I thought that was kind until I looked closer. It had been cut open and sewn up again, very neatly, and the thread ended in a bow. Its heart was gone, Warden. There are more of those little graves out on the bank. Look at them for me. The beetles have been dragging off the string, so bring me some of that, too. I want to know where it comes from.",
  "prog": "Look at the small graves along the bank near Reedwatch, and find more of that string on the Mudshell Beetles.",
  "done": "An otter, a heron and two dogs. It's the same each time, a neat row of stitches with a bow at the end. And this is kitchen string, the sort you tie a roast up with. So this isn't a beast at all. It's somebody who cooks."
 },
 {
  "id": "xra_2",
  "name": "A Very Good Customer",
  "giver": "iska",
  "req": [
   "xra_1"
  ],
  "lv": 24,
  "tale": "The Witch's Shopping List",
  "obj": [
   {
    "t": "loot",
    "m": "mirewolf",
    "item": "Pantry label",
    "n": 3,
    "ch": 0.5,
    "label": "Pantry labels found on the mirewolves"
   },
   {
    "t": "talk",
    "who": "nessa",
    "n": 1,
    "label": "Speak with Nessa Brack",
    "say": "That's my string, and those are my labels. I sell them to a sweet old thing in a big hat. She buys so many jars! I said, \"You must have a large family,\" and she said, \"I'm expecting.\" She left her shopping list on my counter last time. Here it is. \"Jars. Salt. String. Heart, otter: too small. Heart, wolf: too wild. Heart, WARDEN: ask at Reedwatch.\" ... Oh. Oh dear. That's you or Iska, isn't it?"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The wolves out here have started to walk about with paper labels stuck in their fur, like the ones on jam jars. I think whoever took the otter's heart has been at the wolves as well. I can't make out the writing. Get me some more of those labels, and take them to Nessa Brack in Murkholm. She sells everything in this mire that has a label on it, so she may know who bought these.",
  "prog": "Collect pantry labels from the Mirewolves, then ask Nessa Brack about her customer.",
  "done": "She's asking for a Warden's heart, at Reedwatch? I'm the only one at Reedwatch! ... Right. I'm calm. I'm perfectly calm. She came in on the first of the month, so she'll come again on the next one. We're going to get to her first.",
  "area": {
   "near": "nessa",
   "r": 14
  }
 },
 {
  "id": "xra_3",
  "name": "Into the Rotroot Warrens",
  "giver": "iska",
  "req": [
   "xra_2"
  ],
  "lv": 24,
  "tale": "The Witch's Shopping List",
  "obj": [
   {
    "t": "collect",
    "what": "xra_3_0",
    "n": 5,
    "label": "Witch's jars smashed"
   }
  ],
  "nodes": [
   {
    "what": "xra_3_0",
    "kind": "keg",
    "act": "Smash",
    "x": 2944,
    "z": 3294,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_rotroot_0"
  ],
  "area": {
   "x": 2944,
   "z": 3294,
   "r": 20
  },
  "offer": "She lives in the Rotroot Warrens, under the western mountain, north-east of here. You can tell the place because the roots grow uphill. I have two jobs for you there, and I'd like them done before the first of the month, if it's all the same to you. The first is her helpers. They dig for her, and stir, and carry the jars. Clear out ten of them. Then smash whatever is in that larder. If you find a jar with my name on it, smash it twice.",
  "prog": "Enter the Rotroot Warrens at the north foot of the western mountain. Defeat ten cultists, and smash the jars in the Witch's Larder.",
  "done": "There isn't one jar left? Good. I've been putting my hand on my chest all day, just to check. It's a stupid habit. It's still there."
 },
 {
  "id": "xra_4",
  "name": "Witch Gristle",
  "giver": "iska",
  "req": [
   "xra_2"
  ],
  "lv": 25,
  "tale": "The Witch's Shopping List",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_rotroot_2"
  ],
  "offer": "The second job is the cook. Her name is Gristle, and she'll be in the Fungal Hall, stirring. She'll be nice to you. She'll ask if you've eaten. All those rotten things that walk around this mire were hers once. She was trying to make something that lives, and when it came out wrong, she tipped it out of the back door and started again. Don't taste anything. And don't let her put her hand on your chest.",
  "prog": "Witch Gristle stirs her pot in the Fungal Hall of the Rotroot Warrens.",
  "done": "She asked if you had eaten, didn't she? ... I knew it. Do you know what frightens me, Warden? I met her once, before I knew who she was. She gave me a bowl of soup. It was very good soup."
 },
 {
  "id": "xra_5",
  "name": "The Last Page of the Recipe Book",
  "giver": "iska",
  "to": "nessa",
  "req": [
   "xra_3",
   "xra_4"
  ],
  "lv": 25,
  "tale": "The Witch's Shopping List",
  "obj": [
   {
    "t": "talk",
    "who": "elsie",
    "n": 1,
    "label": "Speak with Elsie Wain",
    "say": "I'm not touching that. Is it... is it skin? Read it to me from over there. \"For my daughter. She was always cold. I only wanted to make her something that would keep her warm.\" Oh. Oh, no. She wasn't expecting a baby at all, was she? She'd already had one. Now I'm going to cry, and I'm steering."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "This is her recipe book. It was under the pot. I was going to burn it, but then I read the last page, and now I don't know what to do. I can read words, Warden, but I'm no good at reading people. Elsie is. Let her carry you over to Murkholm, and show it to her on the way. Then ask Nessa whether she wants it for her stove.",
  "prog": "Show Gristle's recipe book to Elsie Wain in Murkholm, then take it to Nessa Brack.",
  "done": "So there was a real child, once. All those hearts were for her. ... Yes, I'll burn it. But I'll copy out page four first. It's only soup, Warden, leeks and barley. It says at the top, \"Her favourite.\" Somebody ought to have it.",
  "item": {
   "n": "The Cook's Heartproof Apron",
   "k": "a",
   "r": 4,
   "l": 25,
   "h": 268
  },
  "area": {
   "near": "elsie",
   "r": 14
  }
 },
 {
  "id": "xrb_1",
  "name": "In Time",
  "giver": "elsie",
  "req": [],
  "lv": 23,
  "tale": "Everything in the Mire Is Dancing",
  "obj": [
   {
    "t": "kill",
    "m": "gloomtoad",
    "n": 5,
    "label": "Gloomtoads made to miss a beat"
   },
   {
    "t": "use",
    "what": "xrb_1_1",
    "n": 4,
    "label": "Mushrooms listened to"
   }
  ],
  "nodes": [
   {
    "what": "xrb_1_1",
    "kind": "mushroom",
    "act": "Listen to",
    "x": 40,
    "z": -300,
    "r": 5.714,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 40,
   "z": -300,
   "r": 8
  },
  "offer": "Don't laugh. The toads are all hopping in time! I noticed because I always sing when I punt, and I kept falling into their beat instead of mine. Hop. Hop, hop. Hop. I hit one with my pole, and it said sorry and got straight back in! Something must be giving them the beat. Go to the pool and see whether you can put them off. And listen to the mushrooms while you're there. I know how that sounds.",
  "prog": "Knock five Gloomtoads out of step in the pool east of Murkholm, and listen to the mushrooms there.",
  "done": "The mushrooms are doing it, too? Then it isn't the toads at all. It comes up out of the ground! Hop. Hop, hop. Hop. Oh, now I've gone and got it in my foot."
 },
 {
  "id": "xrb_2",
  "name": "Seventy-Two to the Minute",
  "giver": "elsie",
  "req": [
   "xrb_1"
  ],
  "lv": 24,
  "tale": "Everything in the Mire Is Dancing",
  "obj": [
   {
    "t": "kill",
    "m": "shambler",
    "n": 5,
    "label": "Fenrot Shamblers stopped in mid-step"
   },
   {
    "t": "talk",
    "who": "tull",
    "n": 1,
    "label": "Speak with Brother Tull",
    "say": "Tap it out for me, on the table. ... Do it again. ... Warden, that isn't a dance. It's a heartbeat. There's a little skip in it, and I know that skip. I slept in the next bed to it for nineteen years. That's Brother Anselm. He kept the lamps here before me, and he had a bad heart. Six years ago he walked out into the mire, to \"give the land something to live for\". We buried an empty box."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I followed some of those rotten shamblers, from a long way off. They walk in time as well! There's a little skip in the beat, and when it comes, they all stumble at once. It would be the funniest thing I ever saw if I could stop shaking. Stop a few of them for me, and feel the beat for yourself. Then tap it out for Brother Tull. He rings the bells, so he's good with rhythm.",
  "prog": "Stop five Fenrot Shamblers near Reedwatch, then tap out the beat for Brother Tull in Murkholm.",
  "done": "It's a man's heart? The whole mire is walking about on one poor man's heart, the toads and the trees and the rotten things and all? And it's been like that for six years? ... I sang to that beat, Warden. I did harmonies.",
  "area": {
   "near": "tull",
   "r": 14
  }
 },
 {
  "id": "xrb_3",
  "name": "The Fungal Behemoth",
  "giver": "elsie",
  "req": [
   "xrb_2"
  ],
  "lv": 24,
  "tale": "Everything in the Mire Is Dancing",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_rotroot_1"
  ],
  "offer": "His heart is under the western mountain, in the Rotroot Warrens. I can feel it in my pole when I push off. Tull says that we need to do two things to stop it, and you ought to hear about them both before you go in. The first is the drum. There's a great big mushroomy thing in the Spore Gardens, and it stamps out the beat, so that everything else knows when to step. If you stop the drum, the rest won't know what to do with their feet.",
  "prog": "The Fungal Behemoth stamps out the beat in the Spore Gardens of the Rotroot Warrens.",
  "done": "They all stopped! Every toad in the pool! They looked at each other, Warden, and they were so EMBARRASSED!"
 },
 {
  "id": "xrb_4",
  "name": "The Rotroot Heart",
  "giver": "tull",
  "req": [
   "xrb_2"
  ],
  "lv": 25,
  "tale": "Everything in the Mire Is Dancing",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_rotroot_3"
  ],
  "offer": "The second thing is Anselm. He asked the land to take him and use him, and I'm sorry to say that it did. He has grown into the very end of that place, and everything that rots gets up and walks for as long as his heart beats. I don't believe he knows. He was a gentle man, Warden. He used to put spiders out of the window in a cup. He would want it to stop, and I'm asking on his behalf.",
  "prog": "Still the Rotroot Heart, at the very end of the Rotroot Warrens.",
  "done": "I felt it stop. I was trimming the lamp, and all of a sudden it was so quiet. ... He never could finish a hymn, you know. He always ran out of breath in the last verse. I've just sung it for him."
 },
 {
  "id": "xrb_5",
  "name": "With a Little Skip in It",
  "giver": "tull",
  "to": "elsie",
  "req": [
   "xrb_3",
   "xrb_4"
  ],
  "lv": 26,
  "tale": "Everything in the Mire Is Dancing",
  "obj": [
   {
    "t": "use",
    "what": "xrb_5_0",
    "n": 1,
    "label": "Brother Anselm's lamp lit"
   },
   {
    "t": "talk",
    "who": "cobb",
    "n": 1,
    "label": "Speak with Cobb Marsh",
    "say": "That bell just missed a beat. Tull never misses a beat. ... No, there it goes again. One, and a two-and, and one. He's doing it on purpose! Do you know, it's rather nice. It sounds like somebody coming home with a stone in his boot."
   }
  ],
  "nodes": [
   {
    "what": "xrb_5_0",
    "kind": "post",
    "act": "Light",
    "x": -60,
    "z": -400,
    "r": 17.143,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -60,
   "z": -400,
   "r": 24
  },
  "offer": "I should like to put a lamp on the causeway, at the place where Anselm walked off it. While you light it, I'll ring the hour, and I'm going to ring it his way, with the skip. Ask Cobb whether it sounds all right from the water. And then would you tell Elsie that she may sing in any time she pleases? It's quite safe now.",
  "prog": "Light a lamp for Brother Anselm on the causeway, ask Cobb how the bell sounds, then tell Elsie Wain.",
  "done": "In any time I like? ... It's no good. I've still got his in my foot. I think I'll keep it. Hop. Hop, hop. Hop. Mind the step, Brother.",
  "item": {
   "n": "Anselm's Skipping Bell",
   "k": "c",
   "r": 4,
   "l": 26,
   "cr": 22,
   "rg": 18
  }
 },
 {
  "id": "xma_1",
  "name": "Knots in a Cord",
  "giver": "maudrey",
  "req": [],
  "lv": 25,
  "tale": "The Spring Tax",
  "obj": [
   {
    "t": "loot",
    "m": "bogfolk",
    "item": "Knotted cord",
    "n": 3,
    "ch": 0.45,
    "label": "Knotted cords found on the raiders"
   },
   {
    "t": "collect",
    "what": "xma_1_1",
    "n": 3,
    "label": "Plundered stores checked"
   }
  ],
  "nodes": [
   {
    "what": "xma_1_1",
    "kind": "crate",
    "act": "Check",
    "x": 4,
    "z": -272,
    "r": 10.582,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 4,
   "z": -272,
   "r": 14.815
  },
  "offer": "Every spring the Blackmire Raiders rob us, and every spring we say, \"Those wicked raiders.\" But look at what they did this time. They took all the grain and left the silver. Raiders don't leave silver, Warden. I think that they're shopping for somebody else. There's an old troll under the eastern mountain. Folk call him Gloomtooth. Look at what's left in our stores, and see what the raiders carry on them.",
  "prog": "Check the plundered stores around Murkholm, and take knotted cords from the Blackmire Raiders.",
  "done": "There's one cord for each village, and a knot for every sack. This is Reedwatch. This is Murkholm. This is the abbey. And this long one is for the raiders themselves. So they're paying as well! They've been robbing us because he's been robbing them. That troll has never once had to get his own feet wet."
 },
 {
  "id": "xma_2",
  "name": "What the Reeve Signed",
  "giver": "maudrey",
  "req": [
   "xma_1"
  ],
  "lv": 26,
  "tale": "The Spring Tax",
  "obj": [
   {
    "t": "talk",
    "who": "cobb",
    "n": 1,
    "label": "Speak with Cobb Marsh",
    "say": "The troll's tax? Of course I know about it. Everyone over fifty does. The year I was nine, he didn't ask for grain. He asked for \"two small ones\". That night the old Reeve went out to him by herself. She came back in the morning, and he never asked for a child again. It was only grain after that, and she never told us how she did it. She was called Maudrey, too. She was our Reeve's granny."
   },
   {
    "t": "talk",
    "who": "nessa",
    "n": 1,
    "label": "Speak with Nessa Brack",
    "say": "I do the town's books. There's a line in them every year that I'm not meant to ask about. \"Forty sacks, by the east post, at night.\" Nobody stole that grain, Warden. We delivered it. It's in our Reeve's own handwriting. I've been waiting eleven years for somebody else to notice."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I know more about Gloomtooth than I've told you. I... No. I can't say it. Ask Cobb about the year that he was nine. Then ask Nessa what's in the town's books. After that, come back here, and you can think whatever you like of me.",
  "prog": "Ask Cobb Marsh and Nessa Brack about the tax.",
  "done": "So now you know. My grandmother made the bargain, my mother kept it, and so did I. We give him forty sacks in the night, we go hungry until May, and he leaves the children alone. I let everybody blame the raiders. But look at this year's cord, Warden. There's a new knot in it. It's a small one. ... I'm done paying.",
  "area": {
   "near": "cobb",
   "r": 14
  }
 },
 {
  "id": "xma_3",
  "name": "Into Mudwallow Caverns",
  "giver": "maudrey",
  "req": [
   "xma_2"
  ],
  "lv": 26,
  "tale": "The Spring Tax",
  "obj": [
   {
    "t": "collect",
    "what": "xma_3_0",
    "n": 5,
    "label": "Tribute sacks taken back"
   }
  ],
  "nodes": [
   {
    "what": "xma_3_0",
    "kind": "crate",
    "act": "Take back",
    "x": 2942,
    "z": 3992,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_mudwallow_0"
  ],
  "area": {
   "x": 2942,
   "z": 3992,
   "r": 20
  },
  "offer": "The way into his caves is at the north foot of the eastern mountain, past the beetle flats. I have two things to ask of you, and I'll ask them both now, while I'm still angry. His mudlings fetch and carry for him, so break ten of them. And fifty years of our grain must be down there somewhere, in the place they call the Wallow. Bring back whatever we can still eat.",
  "prog": "Enter Mudwallow Caverns. Break ten mudlings, and take back the tribute from the Wallow.",
  "done": "He didn't even eat it. Did you see that? These sacks have gone to mould, and the knots are still tied. We went hungry for fifty years, and he left it lying there. He didn't want the grain, Warden. He only wanted us to bring it."
 },
 {
  "id": "xma_4",
  "name": "Gloomtooth the Bog Troll",
  "giver": "maudrey",
  "req": [
   "xma_2"
  ],
  "lv": 28,
  "tale": "The Spring Tax",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_mudwallow_3"
  ],
  "offer": "The second thing is Gloomtooth. He's in his den, at the very bottom. The raiders, the mudlings and the grubs all wait on him, and I don't believe he's stood up in fifty years. When he does, watch for the red ring on the ground. Tell him that it's from the Maudreys, all three of us. Tell him that this is the last delivery.",
  "prog": "Gloomtooth waits in his den, at the very end of Mudwallow Caverns.",
  "done": "Then this will be the first spring in fifty years that nobody in Murkholm goes hungry. I've told them everything, Warden. I stood on a crate and read out the whole book, every year of it. And do you know what they said? They said, \"We know, Maudrey. We were waiting until you were ready.\""
 },
 {
  "id": "xma_5",
  "name": "Who Do We Pay Now?",
  "giver": "maudrey",
  "req": [
   "xma_3",
   "xma_4"
  ],
  "lv": 28,
  "tale": "The Spring Tax",
  "obj": [
   {
    "t": "kill",
    "m": "bogfolk",
    "n": 5,
    "label": "Raiders who had not heard the news told firmly"
   },
   {
    "t": "talk",
    "who": "iska",
    "n": 1,
    "label": "Speak with Iska Reed",
    "say": "Four of them came up to my gate with their hands in the air. They wanted to know who the new troll is. I said that there isn't one. They said, \"Then who do we bring it to?\" And I said, \"You keep it.\" You should have seen their faces, Warden. One of them sat down in the road. I've given them all tea. I don't know what else you do."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The raiders have been paying that troll since their grandfathers' time, too, and nobody has told them how to stop. Some of them don't believe that he's gone, and they're still robbing us for him. Be firm with those. The others have turned up at Reedwatch, and they won't go away. Ask Iska what she wants to do with them.",
  "prog": "Convince the last of the Blackmire Raiders, then see Iska Reed at Reedwatch.",
  "done": "She gave them tea? Well, that's more than I'd have thought of. Tell them there's a market here on Saturdays. They bring us something, and we give them something for it. It'll seem a strange idea at first. It did to me.",
  "item": {
   "n": "The Third Maudrey's Spine",
   "k": "a",
   "r": 4,
   "l": 28,
   "h": 292
  },
  "area": {
   "near": "iska",
   "r": 14
  }
 },
 {
  "id": "xmb_1",
  "name": "Somebody Leaves Things",
  "giver": "nessa",
  "req": [],
  "lv": 25,
  "tale": "Thumbprints",
  "obj": [
   {
    "t": "collect",
    "what": "xmb_1_0",
    "n": 4,
    "label": "Little clay figures picked up"
   }
  ],
  "nodes": [
   {
    "what": "xmb_1_0",
    "kind": "relic",
    "act": "Pick up",
    "x": 4,
    "z": -272,
    "r": 10.582,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 4,
   "z": -272,
   "r": 14.815
  },
  "offer": "Every few nights somebody leaves a present on my step, and it's always made of clay. I've had a duck, and a cup with no bottom, and last night there was a little man, waving. I thought that children did it. But the footprints go down to the water, Warden, and they aren't feet. They're just blobs. There are more of these figures out by the posts. Would you bring them to me? Be careful with them. Somebody went to a lot of trouble.",
  "prog": "Pick up the little clay figures left around the posts of Murkholm.",
  "done": "They all have the same thumbprint on the bottom, and there's a scar across it. I know that thumb. He cut it on my mother's bread knife when he was seven. This is my brother's work, Warden. But Jossen has been dead for twenty years."
 },
 {
  "id": "xmb_2",
  "name": "The Potter of Hollowfen",
  "giver": "nessa",
  "req": [
   "xmb_1"
  ],
  "lv": 26,
  "tale": "Thumbprints",
  "obj": [
   {
    "t": "collect",
    "what": "xmb_2_0",
    "n": 3,
    "label": "Pieces of the old kiln dug up"
   },
   {
    "t": "talk",
    "who": "tull",
    "n": 1,
    "label": "Speak with Brother Tull",
    "say": "Jossen Brack? Yes. The troll wanted a potter, so he took the lad out of Hollowfen, on the same night that the village sank. They say that Jossen made him a golem, out of all the mud and all the front doors of that village. I used to tell people that he must have been wicked. I've been sorry about that for some time. You know, a potter often writes inside the kiln door, where nobody else will look. I'd look there."
   }
  ],
  "nodes": [
   {
    "what": "xmb_2_0",
    "kind": "stones",
    "act": "Dig up",
    "x": -130,
    "z": -520,
    "r": 12.857,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -130,
   "z": -520,
   "r": 18
  },
  "offer": "Jossen and I had our kiln at Hollowfen, before the village sank. I've never known what happened to him that night. If there's anything left on that bank with his mark on it, I want to see it. And ask Brother Tull what he remembers. He taught Jossen to write. I've sold that man a bowl every week for twenty years, and I've never dared to ask him.",
  "prog": "Dig up what is left of the old kiln on the bank near Hollowfen, then ask Brother Tull about Jossen.",
  "done": "There's a letter on the inside of the door. \"N., if you find this. He thinks I am making him a soldier. I am making a door. There is a queen down there, a grub as big as a barn, and she eats the ground from under people. That is what sank us. My golem will stand in front of her and never let her past. Do not be sad. It is my best work. J.\""
 },
 {
  "id": "xmb_3",
  "name": "The Mud Golem",
  "giver": "nessa",
  "req": [
   "xmb_2"
  ],
  "lv": 26,
  "tale": "Thumbprints",
  "obj": [
   {
    "t": "collect",
    "what": "xmb_3_0",
    "n": 4,
    "label": "Pieces of Hollowfen's doors gathered"
   }
  ],
  "nodes": [
   {
    "what": "xmb_3_0",
    "kind": "relic",
    "act": "Gather",
    "x": 2944,
    "z": 3888,
    "r": 14,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_mudwallow_1"
  ],
  "area": {
   "x": 2944,
   "z": 3888,
   "r": 23
  },
  "offer": "Something has gone wrong with Jossen's golem. The posts under our town are sinking, so it isn't holding that grub back any more. A golem has its orders written down inside. If the grubs have eaten the words, it'll do whatever the troll tells it. It's in the Grub Pits, in Mudwallow Caverns. Put it to rest, Warden. Be gentle, if you can. It only does what it's told. And please bring me some of the doors that it's made of. One of them was ours.",
  "prog": "Defeat the Mud Golem in the Grub Pits of Mudwallow Caverns, and gather pieces of Hollowfen's doors.",
  "done": "That one. The blue one. It has my height marked up the side, and his. He was always taller. Until there, look. Until there."
 },
 {
  "id": "xmb_4",
  "name": "The Grub Queen",
  "giver": "nessa",
  "req": [
   "xmb_2"
  ],
  "lv": 27,
  "tale": "Thumbprints",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_mudwallow_2"
  ],
  "offer": "The second thing I'm asking is for him. The Grub Queen is further in, in the Golem Forge. She ate the ground from under forty houses in Hollowfen, and now she's started on ours. That horrible troll scratches her behind the ears. My brother held a door against her for twenty years after he was dead, Warden. Go and finish it for him.",
  "prog": "The Grub Queen lies in the Golem Forge of Mudwallow Caverns.",
  "done": "The posts have stopped creaking. I was standing in the shop, and everything just settled. A bowl slid back to the middle of the shelf, all by itself. I said, \"All right, Joss. You can put it down now.\""
 },
 {
  "id": "xmb_5",
  "name": "It Only Sweeps",
  "giver": "nessa",
  "req": [
   "xmb_3",
   "xmb_4"
  ],
  "lv": 27,
  "tale": "Thumbprints",
  "obj": [
   {
    "t": "collect",
    "what": "xmb_5_0",
    "n": 3,
    "label": "Lumps of good clay gathered"
   },
   {
    "t": "talk",
    "who": "elsie",
    "n": 1,
    "label": "Speak with Elsie Wain",
    "say": "There's a little mud man on my punt! He was there when I got up. He's bailed it out, he's coiled the rope, and now he's standing at the front and waving. I've named him Second Mate. He doesn't seem to want any pay. Is he ours? Can he be ours?"
   }
  ],
  "nodes": [
   {
    "what": "xmb_5_0",
    "kind": "stones",
    "act": "Gather",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "I know now who left me those presents. They're little mudlings that my brother made from the clay he had left over. They never belonged to the troll at all. They've been trying to come home for twenty years, and they're all cracked, poor things. If you fetch me some good clay from the west pools, I can mend them. One of them went off with Elsie, I believe. Would you ask her whether it's behaving?",
  "prog": "Gather clay from the pools west of Murkholm, and ask Elsie Wain about the little mud man.",
  "done": "Mine sweeps. That's all it does. It sweeps the same bit of floor all day long. Joss was just like that! And last night I heard it humming. I don't make bowls as well as he did, Warden. But I've put my thumbprint on the bottom of every one since. Here. This one has yours.",
  "item": {
   "n": "A Bowl With Your Thumbprint",
   "k": "c",
   "r": 4,
   "l": 27,
   "cr": 24,
   "rg": 20
  }
 },
 {
  "id": "xda_1",
  "name": "High Water",
  "giver": "cobb",
  "req": [],
  "lv": 27,
  "tale": "The Tide in the Bog",
  "obj": [
   {
    "t": "use",
    "what": "xda_1_0",
    "n": 4,
    "label": "Tide marks read"
   },
   {
    "t": "loot",
    "m": "bogfolk",
    "item": "Coral token",
    "n": 3,
    "ch": 0.45,
    "label": "Coral tokens taken from the raiders"
   }
  ],
  "nodes": [
   {
    "what": "xda_1_0",
    "kind": "stones",
    "act": "Read",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "I've fished these pools for thirty years, and there's never been a tide. It's a bog, Warden! It doesn't go anywhere! But look at my mooring post. It's wet up to here at noon and dry again by supper, and every day the water comes a bit higher. And now the raiders have started wearing seashells. Where would you even get a seashell? Read the marks on the stones for me, and find out who's giving them that jewellery.",
  "prog": "Read the tide marks in the pools west of Murkholm, and take coral tokens from the Blackmire Raiders.",
  "done": "It's come up by a hand since Monday. And there's writing on these shells. \"The sea is coming. Murgle has promised.\" Who's Murgle? And who asked for a sea?"
 },
 {
  "id": "xda_2",
  "name": "Murgle Has Promised",
  "giver": "cobb",
  "req": [
   "xda_1"
  ],
  "lv": 28,
  "tale": "The Tide in the Bog",
  "obj": [
   {
    "t": "collect",
    "what": "xda_2_0",
    "n": 3,
    "label": "Wet sermons collected"
   },
   {
    "t": "talk",
    "who": "iska",
    "n": 1,
    "label": "Speak with Iska Reed",
    "say": "I've heard him out on the water at night. He has a big, wet voice. \"No more mud, brothers! No more being poor! I will bring in the sea, and you will all have boats!\" They cheer for him. Then he picks out ten or so and takes them down through the whirlpool to \"see the ships\". I count everybody, Warden. Not one of them has come back up."
   }
  ],
  "nodes": [
   {
    "what": "xda_2_0",
    "kind": "paper",
    "act": "Collect",
    "x": 118,
    "z": -478,
    "r": 10,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -478,
   "r": 14
  },
  "offer": "There's a whirlpool in the big mere now, right in the middle of the bog. It swallowed my boat, with my kettle in it! And there are wet papers floating about by the abbey, with some kind of preaching on them. I think they're from this Murgle. Fetch me those. Then ask Iska what she's seen from the watch. I'd go myself, but I haven't got a boat.",
  "prog": "Collect the wet sermons near the Drowned Abbey, then ask Iska Reed what she has seen.",
  "done": "The water comes in, and it goes out, over and over. And people go down there and don't come back. Warden, that isn't a tide. That's breathing! There's something down there that's big enough to move a whole bog when it breathes. Murgle isn't bringing anybody a sea. He's bringing that thing its dinner."
 },
 {
  "id": "xda_3",
  "name": "Tidecaller Murgle",
  "giver": "cobb",
  "req": [
   "xda_2"
  ],
  "lv": 28,
  "tale": "The Tide in the Bog",
  "obj": [
   {
    "t": "collect",
    "what": "xda_3_0",
    "n": 4,
    "label": "Raiders' belongings gathered"
   }
  ],
  "nodes": [
   {
    "what": "xda_3_0",
    "kind": "relic",
    "act": "Gather",
    "x": 3056,
    "z": 2694,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_drowned_1"
  ],
  "area": {
   "x": 3056,
   "z": 2694,
   "r": 20
  },
  "offer": "You can get in through the whirlpool, in the middle of Blackmire, south-west of the crossroads. Hold your nose. I have two jobs for you down there. The first is that preacher. He's in the Eel Pens. He promised poor people a boat, and he fed them to a fish. I've known some bad fishermen, Warden, but that's the wrong way round. And bring back what those lads left behind. Somebody may ask for it.",
  "prog": "Go down the whirlpool into the Drowned Depths. Defeat Tidecaller Murgle in the Eel Pens, and gather what the raiders left in the Coral Gallery.",
  "done": "It's mostly boots. And look, this one brought a little fishing rod. He made it himself. He never even used it. It's still got the... I'm all right. It's the damp."
 },
 {
  "id": "xda_4",
  "name": "The Leviathan of the Mire",
  "giver": "cobb",
  "req": [
   "xda_2"
  ],
  "lv": 30,
  "tale": "The Tide in the Bog",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_drowned_3"
  ],
  "offer": "The second job is the thing that's breathing. It's at the very bottom. The old eelers called it the Leviathan, and they'd never say that name over the water. The harder it breathes, the more of the mire goes under. After another month of this, Murkholm will be a reef. When it gathers itself up, watch for the red ring. And Warden? I've been a fisherman all my life. When you come back, could you tell me how BIG it was?",
  "prog": "The Leviathan waits in the deepest hall of the Drowned Depths.",
  "done": "The whirlpool has gone quiet. I can hear the frogs again. ... So how big was it? Go on. Show me with your arms. ... No. Go outside and show me."
 },
 {
  "id": "xda_5",
  "name": "Everything That Went Down",
  "giver": "cobb",
  "req": [
   "xda_3",
   "xda_4"
  ],
  "lv": 29,
  "tale": "The Tide in the Bog",
  "obj": [
   {
    "t": "collect",
    "what": "xda_5_0",
    "n": 5,
    "label": "Things the whirlpool gave back fished out"
   },
   {
    "t": "talk",
    "who": "iska",
    "n": 1,
    "label": "Speak with Iska Reed",
    "say": "There are six men sitting on my bank with shells round their necks, looking at the water. They keep asking me when the sea is coming. I didn't know what to say. So I said, \"I hear that Cobb Marsh needs a crew.\" Forgive me. It just came out."
   }
  ],
  "nodes": [
   {
    "what": "xda_5_0",
    "kind": "crate",
    "act": "Fish out",
    "x": -40,
    "z": -300,
    "r": 12.857,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": -300,
   "r": 18
  },
  "offer": "The whirlpool has coughed it all up! Everything it ever swallowed! There are hats, and nets, and half a church door! Go round the west pools before it all sinks again. And look out for a blue boat with a kettle in it. Then go and see Iska. She's been shouting something at me from over there, and I can't make out a word of it.",
  "prog": "Fish out what the whirlpool gave back in the pools west of Murkholm, then see Iska Reed.",
  "done": "MY KETTLE! It's still got tea in it! ... Wait. A crew? Me? Six of them? They don't know one end of an eel from the other! ... Did you say that one of them asked about a rod he'd made? Well. He can start on Monday. Somebody will have to tell him about whirlpools.",
  "item": {
   "n": "The One That Nearly Got Away",
   "k": "w",
   "r": 4,
   "l": 29,
   "d": 89
  }
 },
 {
  "id": "xdb_1",
  "name": "Forty Fares",
  "giver": "orvel",
  "req": [],
  "lv": 27,
  "tale": "The Last Ferry",
  "obj": [
   {
    "t": "collect",
    "what": "xdb_1_0",
    "n": 4,
    "label": "Pages of the ferry book found"
   },
   {
    "t": "kill",
    "m": "sentinel",
    "n": 4,
    "label": "Drowned Sentinels moved out of the way"
   }
  ],
  "nodes": [
   {
    "what": "xdb_1_0",
    "kind": "paper",
    "act": "Find",
    "x": 118,
    "z": -478,
    "r": 10,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -478,
   "r": 14
  },
  "offer": "You know how the abbey sank, but I've never told anybody about the ferry. There were forty guests in our house that night. There were pilgrims, and children, and a man with a cello. I put them all on the boat. I said, \"Go on ahead, I'll follow you.\" Then I went back in to argue. I've never heard what became of them, Warden, and I've never dared to ask. The ferryman kept a book. Would you look for it on the bank?",
  "prog": "Search the bank by the Drowned Abbey for pages of the ferry book. The Drowned Sentinels are in the way.",
  "done": "There are forty names, in pencil. And at the end it says, \"Full. Water rough. Abbot not aboard, will not wait.\" He didn't wait for me. So they got away. They must have... But why is the book here, Warden? If they got away, why is the book here?"
 },
 {
  "id": "xdb_2",
  "name": "Bells Below",
  "giver": "orvel",
  "req": [
   "xdb_1"
  ],
  "lv": 28,
  "tale": "The Last Ferry",
  "obj": [
   {
    "t": "loot",
    "m": "stalker",
    "item": "Brass ferry button",
    "n": 3,
    "ch": 0.5,
    "label": "Brass ferry buttons found"
   },
   {
    "t": "talk",
    "who": "cobb",
    "n": 1,
    "label": "Speak with Cobb Marsh",
    "say": "I've seen deckhands walking about on the bottom. They have lamps, and ferry buttons, and they stand in line. I always thought they were off some old wreck. But I never saw a ship's crew with children in it, and one of them carries a big fiddle. I don't go out by that part any more. They look up when you go over. It's as if they're waiting for somebody to let them off."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I would like somebody to tell me that I'm an old man who worries. Those mossy things that stalk the bank will swallow anything. See whether they've swallowed something from the ferry. And ask Cobb. He's out on that water every night, so if there's a boat on the bottom, he'll have seen it.",
  "prog": "Search the Mossback Stalkers for anything from the ferry, then ask Cobb Marsh what he has seen on the bottom.",
  "done": "So they never got across. For a hundred years they've been standing in line down there, waiting for the ferry to land. But the dead don't stay up for so long by themselves, Warden. Take it from me, it's very hard work. Something is keeping them. It's the Eelmother. She has wound herself round that wreck like a hen on her eggs. I think that she likes the company.",
  "area": {
   "near": "cobb",
   "r": 14
  }
 },
 {
  "id": "xdb_3",
  "name": "Into the Drowned Depths",
  "giver": "orvel",
  "req": [
   "xdb_2"
  ],
  "lv": 28,
  "tale": "The Last Ferry",
  "obj": [
   {
    "t": "collect",
    "what": "xdb_3_0",
    "n": 5,
    "label": "Ferry tokens collected in the Wreck Hall"
   }
  ],
  "nodes": [
   {
    "what": "xdb_3_0",
    "kind": "relic",
    "act": "Collect",
    "x": 2942,
    "z": 2792,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_drowned_0"
  ],
  "area": {
   "x": 2942,
   "z": 2792,
   "r": 20
  },
  "offer": "I ought to go down there myself. I've walked to the water's edge twice, and I couldn't do it. So I must ask you. I have two things to ask, and here are both. Go in by the whirlpool in the middle of Blackmire. My passengers won't know you, and they're frightened, so they'll fight. Let them rest. And everybody who paid their fare was given a token. I would like to hold them all in my hand. I want to know how heavy they are.",
  "prog": "Go down into the Drowned Depths. Lay ten of the drowned to rest, and collect the ferry tokens from the Wreck Hall.",
  "done": "They're so light. I had thought... They're so light, Warden. I could have carried every one of them in one hand."
 },
 {
  "id": "xdb_4",
  "name": "The Eelmother",
  "giver": "orvel",
  "req": [
   "xdb_2"
  ],
  "lv": 29,
  "tale": "The Last Ferry",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_drowned_2"
  ],
  "offer": "The second thing is the Eelmother. She must let them go. She lies in the great pool, halfway down. Every eel in the mire is a child of hers, and she's been collecting other people's children as well. I don't think she means any harm by it. I didn't mean any harm, either. It doesn't seem to have helped them very much.",
  "prog": "The Eelmother is coiled in the Mother's Pool, in the Drowned Depths.",
  "done": "I saw them just now, across the water. There was a row of little lamps. They went up the bank and over the hill, and they didn't look back. One of them was playing the cello. He was quite good."
 },
 {
  "id": "xdb_5",
  "name": "Thirty-Nine",
  "giver": "orvel",
  "to": "cobb",
  "req": [
   "xdb_3",
   "xdb_4"
  ],
  "lv": 29,
  "tale": "The Last Ferry",
  "obj": [
   {
    "t": "use",
    "what": "xdb_5_0",
    "n": 1,
    "label": "The landing light lit at last"
   },
   {
    "t": "talk",
    "who": "tull",
    "n": 1,
    "label": "Speak with Brother Tull",
    "say": "I've rung the bell for them, thirty-nine times. Yes, I know that the book says forty. But there are only thirty-nine tokens. So I looked at the last name in the book, and then I looked at it again, and then I had to sit down. \"Cabin boy, aged ten. Can swim.\" Look at his surname, Warden. It's Marsh."
   }
  ],
  "nodes": [
   {
    "what": "xdb_5_0",
    "kind": "post",
    "act": "Light",
    "x": 118,
    "z": -470,
    "r": 10,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 118,
   "z": -470,
   "r": 14
  },
  "offer": "There were forty names in the ferry book, and I've counted these tokens four times. There are thirty-nine. Somebody is missing, and I can't bear to think that one of them is still down there. Light the landing lamp on the steps for me, please, in case he comes. And ask Tull to go through the book again. He has better eyes than I have.",
  "prog": "Light the landing lamp at the abbey, then ask Brother Tull about the fortieth name.",
  "done": "Marsh? But that's my name. ... Granddad? My granddad was afraid of water! He wouldn't even wash! Everyone used to laugh at him, and all he'd ever say was, \"I got off early.\" So he swam it. He was TEN, in the dark, and he swam it, and he went and lived up a hill and never told a soul. And then I went and took up eels! ... Tell the Abbot, Warden. Tell him that one of them got home. Tell him he's got a grandson.",
  "item": {
   "n": "The Fortieth Token",
   "k": "c",
   "r": 4,
   "l": 29,
   "cr": 27,
   "rg": 24
  }
 },
 {
  "id": "xua_1",
  "name": "My Stakes Are Walking",
  "giver": "ilsa",
  "req": [],
  "lv": 31,
  "tale": "The Map That Moves",
  "obj": [
   {
    "t": "use",
    "what": "xua_1_0",
    "n": 4,
    "label": "Marker stakes hammered in"
   },
   {
    "t": "kill",
    "m": "wurmling",
    "n": 5,
    "label": "Red Wurmlings cleared off the line"
   }
  ],
  "nodes": [
   {
    "what": "xua_1_0",
    "kind": "trap",
    "act": "Set",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "I draw the maps here, and I am good at it. But in the last month I have lost four caravans on roads that I drew myself. So I went out to look. My marker stakes are still standing in a nice straight line, and the whole line is forty paces too far to the left. Dunes move, I know that. Stakes do not. Hammer in four new ones, and I will sit on the ridge all night and watch them. Mind the wurmlings.",
  "prog": "Hammer four marker stakes into the Red Dunes, and clear the Red Wurmlings off the line.",
  "done": "The wind did not blow them over, and they did not sink. They went past me, Warden! All four of them went by in a row, like people on a barge. It is not the sand that moves. It is something under the sand."
 },
 {
  "id": "xua_2",
  "name": "One Long Curve",
  "giver": "ilsa",
  "req": [
   "xua_1"
  ],
  "lv": 32,
  "tale": "The Map That Moves",
  "obj": [
   {
    "t": "loot",
    "m": "prowler",
    "item": "Broken spearhead",
    "n": 1,
    "ch": 0.35,
    "label": "A broken spearhead found in a prowler"
   },
   {
    "t": "talk",
    "who": "saffa",
    "n": 1,
    "label": "Speak with Captain Saffa Dunmore",
    "say": "Show me the whole map again. ... I'm a soldier, so I'll tell you what I see. I see a siege. Here, and here, and here. Those are the places where you lost a caravan, and together they make a ring. My town is in the middle of it. How long has that ring been closing? ... Ilsa didn't tell you, did she? Warden, how long?"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "I put a dot on my map for every single thing that has moved, and I do not like the shape that they make. Take it to the Captain while I check the numbers. And there is something else. The prowlers dig in those dunes, and one of them had half a spearhead stuck in its jaw. There was part of a mark on it. Find me the other half. It is probably nothing. But if the mark is a swallow, come back quickly.",
  "prog": "Find the broken spearhead on the Dune Prowlers, then show Ilsa's map to Captain Saffa.",
  "done": "It is a swallow. My brother cut one on everything he owned. His name was Arin. Eleven years ago he went out to find what moves the dunes. He told me that it was one animal, as long as a street, and I laughed at him. He called it the Elder. It has been winding itself round Dunehold ever since, and I drew it, Warden. I drew it every month, and I called it a map.",
  "area": {
   "near": "saffa",
   "r": 14
  }
 },
 {
  "id": "xua_3",
  "name": "Into Wurmhollow",
  "giver": "ilsa",
  "req": [
   "xua_2"
  ],
  "lv": 32,
  "tale": "The Map That Moves",
  "obj": [
   {
    "t": "collect",
    "what": "xua_3_0",
    "n": 4,
    "label": "Arin's survey markers collected"
   }
  ],
  "nodes": [
   {
    "what": "xua_3_0",
    "kind": "relic",
    "act": "Collect",
    "x": 2942,
    "z": 6392,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_wurmhollow_0"
  ],
  "area": {
   "x": 2942,
   "z": 6392,
   "r": 20
  },
  "offer": "Arin got further than I ever did. If he found the way in, he will have left markers. He never went into a cupboard without leaving a marker. The way in is a cave mouth on the south side of the Red Dunes. I have two things to ask of you there. First, clear out the sandlings. They live on that animal like fleas on a dog. Then follow the swallows, and bring me every marker you find.",
  "prog": "Enter Wurmhollow on the south side of the Red Dunes. Clear ten sandlings, and collect Arin's markers among the Shed Skins.",
  "done": "One, two, three, four. He numbered them. And look at the last one. \"Ilsa, if you are reading this, I win.\" ... He did. He was right, and he won. You idiot. You wonderful idiot."
 },
 {
  "id": "xua_4",
  "name": "The Elder Sandwurm",
  "giver": "ilsa",
  "req": [
   "xua_2"
  ],
  "lv": 34,
  "tale": "The Map That Moves",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_wurmhollow_3"
  ],
  "offer": "The second thing is the animal itself. It has not woken up properly in a thousand years. When it only turns over, a town is gone, and in four weeks that ring will be closed. It lies at the very bottom of the hollow. When it rears up, watch for the red ring on the ground. And if there is an old spear stuck in it, with a swallow on it, then that is not yours to use, Warden. ... No. Do use it. He would love that.",
  "prog": "The Elder Sandwurm lies in the Elder's Coil, at the very bottom of Wurmhollow.",
  "done": "The Elder is dead? Then the dunes will finally keep still. I put in a stake this morning, and at noon it was in the same place. I stood there and looked at it, and I cried like a child. I owe you a drink, Warden, and a map of every safe way across."
 },
 {
  "id": "xua_5",
  "name": "Put a Name on It",
  "giver": "ilsa",
  "to": "saffa",
  "req": [
   "xua_3",
   "xua_4"
  ],
  "lv": 33,
  "tale": "The Map That Moves",
  "obj": [
   {
    "t": "use",
    "what": "xua_5_0",
    "n": 1,
    "label": "A flag raised on the last dune"
   },
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "A road that stays where it's put? For my CAMELS? And she has called it the Arin Road? ... I knew him, you know. He once drew a map of my nose, to scale. It was very unkind and very accurate. Tell her that the first caravan down that road goes free. No, tell her it goes for half price. He would never believe free."
   }
  ],
  "nodes": [
   {
    "what": "xua_5_0",
    "kind": "banner",
    "act": "Raise",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "I have to draw the whole desert again, and this time it will be true for longer than a week. Until now there was always a blank in the middle, because I never knew what to write there. Now I do. Put up a flag on that spot for me. Tell Oren that he has a road again. Then show the Captain the new map, and tell her that there is no ring on it.",
  "prog": "Raise a flag on the Red Dunes, tell Oren Saltwhistle about the road, then bring the new map to Captain Saffa.",
  "done": "No ring. Good. Good work. ... She has written something here, in the middle of the dunes, very small. \"Arin was right.\" I'll have that cut in stone. In LARGE letters. That's an order.",
  "item": {
   "n": "The Mapmaker's Long Coat",
   "k": "a",
   "r": 4,
   "l": 33,
   "h": 339
  }
 },
 {
  "id": "xub_1",
  "name": "Two Coppers Each",
  "giver": "tamsinw",
  "req": [],
  "lv": 31,
  "tale": "Fresh Desert Melons",
  "obj": [
   {
    "t": "collect",
    "what": "xub_1_0",
    "n": 4,
    "label": "Suspicious melons confiscated"
   },
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "These? I bought six of them! They were two coppers each, off a man with a scarf over his face. They're the best melons I ever... Well, no, I haven't opened one yet. I'm letting them ripen under my blanket. They like to be warm. You can feel the seeds moving about! ... Tamsin. Tamsin, why is she looking at me like that?"
   }
  ],
  "nodes": [
   {
    "what": "xub_1_0",
    "kind": "eggsac",
    "act": "Confiscate",
    "x": 58,
    "z": 268.09,
    "r": 5.455,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 58,
   "z": 268.09,
   "r": 7.637
  },
  "offer": "I don't talk much, so listen. Somebody is selling melons in Dunehold. There are no melons in this desert. I picked one up, and something inside it kicked me. Please go round the market and collect them all, and don't shake them. Then talk to Oren. He has been sleeping next to his.",
  "prog": "Ask nothing, shake nothing: collect the \"melons\" around Dunehold, then speak with Oren Saltwhistle.",
  "done": "One of them winked at me. ... They're eggs, Warden. They're wurm eggs. There are eleven dozen of them, and they're in people's houses. I think I'm going to have to talk a bit more than usual for the next few days."
 },
 {
  "id": "xub_2",
  "name": "She Can Smell Them",
  "giver": "tamsinw",
  "req": [
   "xub_1"
  ],
  "lv": 32,
  "tale": "Fresh Desert Melons",
  "obj": [
   {
    "t": "loot",
    "m": "raider",
    "item": "Melon receipt",
    "n": 3,
    "ch": 0.5,
    "label": "Melon receipts taken from the raiders"
   },
   {
    "t": "collect",
    "what": "xub_2_1",
    "n": 3,
    "label": "Wrecked wagons looked at"
   },
   {
    "t": "talk",
    "who": "ilsa",
    "n": 1,
    "label": "Speak with Ilsa Ketter",
    "say": "Those wagons were not robbed. Everything is still in them, except for the melons. And look at how the wood is broken. It is broken upwards. Something came up from underneath, went straight to that one crate, and ignored a whole box of silver. I have seen a goat do that to a barn door, Warden. That is not hunger. That is somebody who wants her children back."
   }
  ],
  "nodes": [
   {
    "what": "xub_2_1",
    "kind": "wood",
    "act": "Look at",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "The raiders dig up those eggs and sell them as melons. I don't think they know what they have. And this week I've lost two wagons, and both of them were carrying melons. Go and look at the wrecks, and get the raiders' receipts, so that I know where the eggs went. Then ask Ilsa what did that to my wagons. I'm driving the next one, so I would like to know.",
  "prog": "Take melon receipts from the Dustveil Raiders, look at the wrecked wagons in the Red Dunes, then ask Ilsa Ketter.",
  "done": "It's a mother. And a hundred and thirty of her eggs are in people's beds. She isn't attacking our caravans, Warden. She's looking for her children, one box at a time, and now she has turned toward the town. Ilsa says that there's a father, too. He was asleep when they robbed the nest. He isn't asleep now."
 },
 {
  "id": "xub_3",
  "name": "The Brood Mother",
  "giver": "tamsinw",
  "req": [
   "xub_2"
  ],
  "lv": 32,
  "tale": "Fresh Desert Melons",
  "obj": [
   {
    "t": "use",
    "what": "xub_3_0",
    "n": 5,
    "label": "Eggs put back in the nest"
   }
  ],
  "nodes": [
   {
    "what": "xub_3_0",
    "kind": "eggsac",
    "act": "Put back",
    "x": 2944,
    "z": 6288,
    "r": 14,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_wurmhollow_1"
  ],
  "area": {
   "x": 2944,
   "z": 6288,
   "r": 23
  },
  "offer": "I tried to give the eggs back. I left a whole crate out on the dune. She took it, and then she took the goat, the shed and the well. She has lost her head, and she won't stop now until she has pulled down the town. So there are two things to do in Wurmhollow. The first is her, in the Egg Chambers. I'm sorry for her, and I'm still asking. And put the eggs back in the nest. They didn't do anything.",
  "prog": "In the Egg Chambers of Wurmhollow, defeat the Brood Mother, and put five eggs back.",
  "done": "It was a rotten job. You did it, and I didn't thank you nicely. So, thank you. ... I've written to the man with the scarf. I used up a month of words. Most of them were the same one."
 },
 {
  "id": "xub_4",
  "name": "Old Thrasher",
  "giver": "tamsinw",
  "req": [
   "xub_2"
  ],
  "lv": 33,
  "tale": "Fresh Desert Melons",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_wurmhollow_2"
  ],
  "offer": "The second thing is the father, Old Thrasher. He slept while they robbed his nest, and now he's making up for it. He has broken nineteen wagons, and there was nothing in seventeen of them. He's in the big nest in the middle of the hollow, throwing himself against the walls. My cousin Perrin says that you should reason with an angry father. Perrin has never met one.",
  "prog": "Old Thrasher rages in the Mother's Nest, in the middle of Wurmhollow.",
  "done": "I drove the whole road this morning with a cup of tea on my knee, and I didn't spill it. Then I turned round and drove it again, just for that."
 },
 {
  "id": "xub_5",
  "name": "One Left Over",
  "giver": "tamsinw",
  "to": "oren",
  "req": [
   "xub_3",
   "xub_4"
  ],
  "lv": 33,
  "tale": "Fresh Desert Melons",
  "obj": [
   {
    "t": "talk",
    "who": "oren",
    "n": 1,
    "label": "Speak with Oren Saltwhistle",
    "say": "It hatched, under my hat! I'd forgotten that I kept one back. I know, I KNOW. It's this long, it has no eyes, and it thinks that Beatrice is its mother. And Beatrice is letting it, Warden! She hasn't let anybody sit next to her for nine years. ... What does it eat? Don't say \"wagons\"."
   },
   {
    "t": "use",
    "what": "xub_5_1",
    "n": 1,
    "label": "A soft hole dug, far from the road"
   }
  ],
  "nodes": [
   {
    "what": "xub_5_1",
    "kind": "mound",
    "act": "Dig",
    "x": 112,
    "z": 317.91,
    "r": 11.688,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 112,
   "z": 317.91,
   "r": 16.363
  },
  "offer": "I counted the eggs. There were a hundred and thirty-two, and we gave back a hundred and thirty-one. I didn't need to ask who had the last one. I just looked at Oren's hat, and it moved. Go and see him. Then find a nice soft bit of dune, a long way from my road, and dig a hole for it. He'll have to let it go, and somebody has to do that part for him.",
  "prog": "Speak with Oren Saltwhistle about his hat, then dig a soft hole in the Red Dunes.",
  "done": "It went straight in. It didn't even look round. ... They never do. That's good, Warden. That means you did it right. ... Beatrice has been standing by the gate for an hour. We aren't going to say anything about it. Come and have some melon. It's a real one. I checked.",
  "item": {
   "n": "Not a Melon",
   "k": "c",
   "r": 4,
   "l": 33,
   "cr": 32,
   "rg": 29
  }
 },
 {
  "id": "xoa_1",
  "name": "The Ninth Company",
  "giver": "mara",
  "req": [],
  "lv": 33,
  "tale": "Three Hundred Letters",
  "obj": [
   {
    "t": "loot",
    "m": "sanddead",
    "item": "Regimental button",
    "n": 5,
    "ch": 0.6,
    "label": "Regimental buttons collected"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The skeletons in the Bonefield! I always thought that they were lost travellers. But yesterday I dropped my tea, and forty of them turned to the left, all at once. Travellers don't do that, Warden. Soldiers do. I looked at one through my good glass, and it has brass buttons with a number on them. Could you get me a few? If all the numbers are the same, then I know who they were. If they're different, then it's only a nuisance.",
  "prog": "Collect regimental buttons from the Sandbound Dead in the Bonefield.",
  "done": "Nine. Nine. Nine. They're all the same! It's the Ninth Company, under a General Kethran. I've read about them. Two hundred years ago he marched three hundred men into the desert to guard a well, and it was dry when they got there. That's all that the book says. \"It was dry.\" And then there's a full stop.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "xoa_2",
  "name": "Dear Madam",
  "giver": "mara",
  "req": [
   "xoa_1"
  ],
  "lv": 34,
  "tale": "Three Hundred Letters",
  "obj": [
   {
    "t": "collect",
    "what": "xoa_2_0",
    "n": 4,
    "label": "Unsent letters dug up"
   },
   {
    "t": "kill",
    "m": "marrow",
    "n": 4,
    "label": "Marrow Crawlers driven off the old camp"
   },
   {
    "t": "talk",
    "who": "rafi",
    "n": 1,
    "label": "Speak with Rafi Wain",
    "say": "My little cousins have started marching in their sleep. They all get up at the same moment, walk to the end of the street and stand up straight, and somebody who isn't there counts them. My aunt has tied bells to their feet. Last night I pulled the smallest one out of the line, and he said, \"Private Rafi's brother, reporting.\" Warden, I don't have a brother."
   }
  ],
  "nodes": [
   {
    "what": "xoa_2_0",
    "kind": "paper",
    "act": "Dig up",
    "x": -108,
    "z": 329.91,
    "r": 11.039,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -108,
   "z": 329.91,
   "r": 15.455
  },
  "offer": "I think I've found where the general had his tent, out in the Bonefield. Generals write everything down, so his papers may still be there. Would you dig them up? I want to know why his men are still marching. And then see young Rafi. He's been trying to tell me something for two days, and I keep saying \"in a minute\". I'm afraid that I say that a lot.",
  "prog": "Dig up the general's papers in the Bonefield, then ask Rafi Wain in Palmwell what is wrong.",
  "done": "\"Dear Madam, it is my sad duty to inform you.\" All of these letters begin like that, and then they stop. He had three hundred of them to write, and he couldn't finish a single one. So he never told their families, and he never told his men that they were dead. He just goes on calling the roll. And when somebody doesn't answer, he fills the gap with whoever is nearest. That's us, Warden. That's Palmwell. That's the CHILDREN!"
 },
 {
  "id": "xoa_3",
  "name": "Into the Marrow Deeps",
  "giver": "mara",
  "req": [
   "xoa_2"
  ],
  "lv": 34,
  "tale": "Three Hundred Letters",
  "obj": [
   {
    "t": "collect",
    "what": "xoa_3_0",
    "n": 5,
    "label": "Name tags collected"
   }
  ],
  "nodes": [
   {
    "what": "xoa_3_0",
    "kind": "relic",
    "act": "Collect",
    "x": 2944,
    "z": 5694,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_marrow_0"
  ],
  "area": {
   "x": 2944,
   "z": 5694,
   "r": 20
  },
  "offer": "There are whole halls under those bones, and the way in is a cave mouth at the west edge of the Bonefield. I have two things for you to do there, and I've written them both on your hand while you were looking at the map. The first is his soldiers. They want so much to be dismissed. Lay ten of them to rest. And collect the name tags out of the pit, because somebody will have to finish those letters.",
  "prog": "Enter the Marrow Deeps at the west edge of the Bonefield. Lay ten soldiers to rest, and collect their name tags.",
  "done": "Alwin Tarr. Josse Penn. Big Matthis. It really does say \"Big Matthis\". Thank you, Warden. I've got my good pen out."
 },
 {
  "id": "xoa_4",
  "name": "Gravelord Kethran",
  "giver": "mara",
  "req": [
   "xoa_2"
  ],
  "lv": 35,
  "tale": "Three Hundred Letters",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_marrow_2"
  ],
  "offer": "The second thing is the General. They call him the Gravelord now, though I don't suppose that anybody asked him. Every skeleton in that desert is still marching, only because he won't say \"dismissed\". He's in the middle of the Deeps, calling the roll. When he asks for your name, don't tell him. You'll want to. That's how he gets people.",
  "prog": "Defeat Gravelord Kethran in the Gravelord's Court, in the middle of the Marrow Deeps.",
  "done": "He said it? At the very end, he said, \"Company... dismissed\"? ... Rafi's cousins all slept through the night, Warden. The smallest one snored. His mother sat there and listened to him until the sun came up."
 },
 {
  "id": "xoa_5",
  "name": "To Whom It May Concern",
  "giver": "mara",
  "to": "nadira",
  "req": [
   "xoa_3",
   "xoa_4"
  ],
  "lv": 35,
  "tale": "Three Hundred Letters",
  "obj": [
   {
    "t": "collect",
    "what": "xoa_5_0",
    "n": 3,
    "label": "Finished letters collected from the villagers"
   },
   {
    "t": "talk",
    "who": "rafi",
    "n": 1,
    "label": "Speak with Rafi Wain",
    "say": "We all wrote some. I did nine! Mara said to write it the way that you'd like to hear it. So I put, \"Dear Madam, he was very brave, and he was a bit funny, and he wasn't by himself.\" Is that all right? I didn't know if I was allowed to say funny. ... I did the one for Big Matthis. I said that he was big."
   }
  ],
  "nodes": [
   {
    "what": "xoa_5_0",
    "kind": "paper",
    "act": "Collect",
    "x": 10.91,
    "z": 348.82,
    "r": 7.143,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 10.91,
   "z": 348.82,
   "r": 10
  },
  "offer": "The General never finished his three hundred letters, so I'm going to do it for him. But I only have two hands, and one of them has tea in it. So I asked for help at the well, and the whole of Palmwell came! They've been writing for two days. Would you collect the last ones, and see how Rafi is getting on? Then take them to Nadira. There's nobody left to post them to, but there's somebody who will read them out.",
  "prog": "Collect the finished letters around Palmwell, speak with Rafi, then take them all to Nadira at the well.",
  "done": "Three hundred. Give them here. I'll read them down the well, one every evening. It'll take me most of a year, and the water will remember them. ... This last one isn't to a mother. It's in Mara's writing. \"Dear General. It was dry. It was not your fault. Yours sincerely.\"",
  "item": {
   "n": "General Kethran's Last Parade Coat",
   "k": "a",
   "r": 4,
   "l": 35,
   "h": 357
  }
 },
 {
  "id": "xob_1",
  "name": "Grandmother Is Missing",
  "giver": "nadira",
  "req": [],
  "lv": 33,
  "tale": "Spare Parts",
  "obj": [
   {
    "t": "collect",
    "what": "xob_1_0",
    "n": 4,
    "label": "Empty graves looked at"
   },
   {
    "t": "kill",
    "m": "ashjackal",
    "n": 5,
    "label": "Ashen Jackals caught in the graveyard"
   }
  ],
  "nodes": [
   {
    "what": "xob_1_0",
    "kind": "mound",
    "act": "Look at",
    "x": 10.91,
    "z": 348.82,
    "r": 7.143,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 10.91,
   "z": 348.82,
   "r": 10
  },
  "offer": "My grandmother is missing, Warden, and she's been dead for nine years. Her grave is empty, and so are three others. Everybody here blames the jackals. They do hang about, so chase them off for me. But I've seen what a jackal does to a grave, and this looks different. Look into those holes, and tell me whether somebody dug down from the top, or whether something pushed up from below.",
  "prog": "Chase the Ashen Jackals from around Palmwell's graves, and look into the empty ones.",
  "done": "It was pushed up from below? Then nobody dug them out at all. They got up by themselves, because something called them. ... My grandmother never once came when she was called, not in her whole life. She'll be furious."
 },
 {
  "id": "xob_2",
  "name": "The List",
  "giver": "nadira",
  "req": [
   "xob_1"
  ],
  "lv": 34,
  "tale": "Spare Parts",
  "obj": [
   {
    "t": "loot",
    "m": "marrow",
    "item": "Tagged bone",
    "n": 4,
    "ch": 0.6,
    "label": "Tagged bones taken from the crawlers"
   },
   {
    "t": "talk",
    "who": "mara",
    "n": 1,
    "label": "Speak with Mara Quill",
    "say": "Oh, somebody has labelled them! How sensible. How dreadful. \"Left thigh, tall.\" \"Ribs, eleven, matching.\" \"Spine, long, needs six more.\" It's a shopping list, Warden! I've added it all up on my sleeve. If you put these pieces together, it's as tall as a lighthouse, and it's nearly finished. There's only one thing that isn't ticked. It still wants hands."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The crawlers in the Bonefield are carrying bones about in their mouths, like dogs with sticks. They don't eat them. They're bringing them to somebody. And there's a little label tied to each one. Take a few off them and show them to Mara. I want to know who is collecting my people. If one of the labels says \"difficult\", then that one is ours.",
  "prog": "Take tagged bones from the Marrow Crawlers in the Bonefield, then show them to Mara Quill.",
  "done": "It needs hands? My grandmother was the best weaver between here and the coast. And there were potters in that graveyard, and fishermen, and people who played the drum. So it isn't short of bones, Warden. It has been going through my whole village, looking for a good pair of hands.",
  "area": {
   "near": "mara",
   "r": 14
  }
 },
 {
  "id": "xob_3",
  "name": "The Ossuary Maw",
  "giver": "nadira",
  "req": [
   "xob_2"
  ],
  "lv": 34,
  "tale": "Spare Parts",
  "obj": [
   {
    "t": "collect",
    "what": "xob_3_0",
    "n": 4,
    "label": "Palmwell keepsakes rescued"
   }
  ],
  "nodes": [
   {
    "what": "xob_3_0",
    "kind": "relic",
    "act": "Rescue",
    "x": 2994,
    "z": 5648,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_marrow_1"
  ],
  "area": {
   "x": 2994,
   "z": 5648,
   "r": 20
  },
  "offer": "They all go in through a cave mouth at the west edge of the Bonefield. I have two things to ask of you, and I'd like you to have them both before you're down there. The first is in the Rib Hall. There's a thing that chews up the bones that don't fit, and it has been through three villages already. Stop it. And my people were buried with their things, a thimble or a pipe. Bring me what you can find.",
  "prog": "Defeat the Ossuary Maw in the Rib Hall of the Marrow Deeps, and rescue what was buried with the dead of Palmwell.",
  "done": "The thimble. That's hers. It has a dent in it, because she used to rap you on the head with it if your knots were loose. ... Would you mind? Just once. Just here. ... Thank you."
 },
 {
  "id": "xob_4",
  "name": "The Bone Colossus",
  "giver": "nadira",
  "req": [
   "xob_2"
  ],
  "lv": 36,
  "tale": "Spare Parts",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_marrow_3"
  ],
  "offer": "The second thing is what they were building, and it's at the very bottom. It's a giant made of bones. It hasn't got its hands yet, but it's already walking about, and our well can feel it. If it comes out into the daylight, then everybody who was ever buried will get up and go to it. My people have earned their sleep. So take it to pieces. But be careful with it, Warden. Some of that is my family.",
  "prog": "The Bone Colossus walks in the Colossus' Grave, at the end of the Marrow Deeps.",
  "done": "So it's just bones again? Good. Bones I can manage. I've sent two men down there with a cart and a great many blankets. I told them to say \"excuse me\" each time."
 },
 {
  "id": "xob_5",
  "name": "Left-Handed",
  "giver": "nadira",
  "to": "mara",
  "req": [
   "xob_3",
   "xob_4"
  ],
  "lv": 35,
  "tale": "Spare Parts",
  "obj": [
   {
    "t": "use",
    "what": "xob_5_0",
    "n": 4,
    "label": "Graves filled in again"
   },
   {
    "t": "talk",
    "who": "tobi",
    "n": 1,
    "label": "Speak with Tobi Ferrow",
    "say": "I did my dad. I knew him straight away, because his knee clicks. It STILL clicks! And there's one arm left over that nobody has claimed. We were all standing round it, being very respectful, and it slapped my hand away from the biscuits. So we think that's probably Nadira's grandmother."
   }
  ],
  "nodes": [
   {
    "what": "xob_5_0",
    "kind": "mound",
    "act": "Fill in",
    "x": 10.91,
    "z": 348.82,
    "r": 7.143,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 10.91,
   "z": 348.82,
   "r": 10
  },
  "offer": "We've brought them all home, but they're a little bit mixed up. The whole village is out there with lamps, asking, \"Is this one yours?\" It's the strangest party that I was ever at. Would you help us fill in the graves that are finished? Ask Tobi how he's getting on. And then go and see Mara. She has a hand that she can't place, and she's much too interested in it.",
  "prog": "Help fill in the graves around Palmwell, see how Tobi is doing, then speak with Mara Quill.",
  "done": "It's a left hand, and look at the wear on that finger! That's sixty years of thread! I was only going to draw it. But it took the pencil away from me, Warden, and it wrote, \"KNOTS TOO LOOSE.\" I've given it back. I've apologised. I'm going to wear a hat for a few days.",
  "item": {
   "n": "The Weaver's Thimble",
   "k": "c",
   "r": 4,
   "l": 35,
   "cr": 34,
   "rg": 31
  }
 },
 {
  "id": "xha_1",
  "name": "They All Point the Same Way",
  "giver": "vey",
  "req": [],
  "lv": 34,
  "tale": "Three Generations of Trackers",
  "obj": [
   {
    "t": "kill",
    "m": "scorpion",
    "n": 6,
    "label": "Redcliff Scorpions brought down"
   },
   {
    "t": "collect",
    "what": "xha_1_1",
    "n": 3,
    "label": "Tail scratches read"
   }
  ],
  "nodes": [
   {
    "what": "xha_1_1",
    "kind": "stones",
    "act": "Read",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 3,
    "once": true
   }
  ],
  "asks": [
   [
    "What did they say then?",
    "She never told us. She came back from that canyon, and she took up knitting."
   ]
  ],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "Do you see those tracks? A scorpion does not walk in a straight line. It goes where the shade is. But every night these ones walk in from the south, straight across the hot rock, and before dawn they go back. Somebody is calling them. My mother saw the same thing, and her mother before her. Bring down a few for me, and look at the scratches that they leave on the stones. I want to know whether they still say what they said in Gran's day.",
  "prog": "Bring down six Redcliff Scorpions, and read the scratches they leave in the canyon.",
  "done": "It is the same mark. There is one long line, and there are eleven little ones beside it. That is a queen and her daughters. Every scorpion in this canyon obeys one of the eleven, and all eleven of them obey her. So Gran knew, Warden. She knew the whole time, and she never said a word."
 },
 {
  "id": "xha_2",
  "name": "Gran's Notebook",
  "giver": "vey",
  "req": [
   "xha_1"
  ],
  "lv": 35,
  "tale": "Three Generations of Trackers",
  "obj": [
   {
    "t": "collect",
    "what": "xha_2_0",
    "n": 4,
    "label": "Pages of Gran's notebook found"
   },
   {
    "t": "talk",
    "who": "garrick",
    "n": 1,
    "label": "Speak with Garrick Redhand",
    "say": "Vey's gran? I met her when I was a lad. My dad had just started to dig here, and she came up to him and said, \"Not past the red rock. Please.\" Dad said, \"Why?\" And she said, \"Because I gave my word.\" We all thought that the sun had got to her. ... We went past the red rock, Warden. That was thirty years ago. That's when the scorpions started."
   }
  ],
  "nodes": [
   {
    "what": "xha_2_0",
    "kind": "paper",
    "act": "Find",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "Gran had a notebook. On the day that Mum said she wanted to be a tracker, too, Gran threw it into the canyon. Mum looked for it all her life, and I have looked for it for all of mine. Now that you have cleared off some of the scorpions, we may get to the bottom. Find me the pages. Then ask Garrick whether he remembers her. He is older than he looks.",
  "prog": "Search the canyon for the pages of Gran's notebook, then ask Garrick Redhand about her.",
  "done": "\"I found the Empress. She was asleep, with a thousand young round her. I had my spear at her eye, and I could not do it. She woke, and she looked at me, and she let me go. So I drew a line at the red rock. I told her that we would stay on this side, and she would stay on that. She has kept to it. God help us if we do not.\" ... And then we built a town on her side. Mum died down there, Warden. She always thought that Gran had been scared."
 },
 {
  "id": "xha_3",
  "name": "Into the Stingdeep Hive",
  "giver": "vey",
  "req": [
   "xha_2"
  ],
  "lv": 35,
  "tale": "Three Generations of Trackers",
  "obj": [
   {
    "t": "collect",
    "what": "xha_3_0",
    "n": 5,
    "label": "Larva cells counted"
   }
  ],
  "nodes": [
   {
    "what": "xha_3_0",
    "kind": "eggsac",
    "act": "Count",
    "x": 3058,
    "z": 6992,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_hive_0"
  ],
  "area": {
   "x": 3058,
   "z": 6992,
   "r": 20
  },
  "offer": "We broke Gran's promise first. If we could fix that by moving the town, I would move it. But the scratches say that the Empress has a thousand more on the way, and they will not stop at Redcliff. They will go on until nothing is left that moves. Her hive is under the southern mountain, east of the canyon. I have two things for you. Clear out the drones, and count the cells in the nursery. I need to know whether I am right. I would love to be wrong.",
  "prog": "Enter the Stingdeep Hive at the foot of the southern mountain. Defeat ten drones, and count the cells in the Larva Nursery.",
  "done": "There are two thousand of them? And every one is facing north, toward us. ... So I am right. Mum always said that it is the worst part of the job."
 },
 {
  "id": "xha_4",
  "name": "The Scorpion Empress",
  "giver": "vey",
  "req": [
   "xha_2"
  ],
  "lv": 37,
  "tale": "Three Generations of Trackers",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_hive_3"
  ],
  "offer": "The second thing is the Empress herself. My gran had her at the point of a spear and could not do it. My mum never got near enough. I would go, but I found something out when I read those pages. I would stop as well. So it has to be somebody whom she never let go. Watch for the red ring, Warden. She does not strike twice. She does not need to.",
  "prog": "The Scorpion Empress sits on her throne at the end of the Stingdeep Hive.",
  "done": "The hive is silent, and the canyon is safe. You have done what three generations of trackers could not. ... Was she afraid? No. No, she would not have been. Take her stinger. Gran would tell you to look after it."
 },
 {
  "id": "xha_5",
  "name": "The Last Page",
  "giver": "vey",
  "to": "garrick",
  "req": [
   "xha_3",
   "xha_4"
  ],
  "lv": 36,
  "tale": "Three Generations of Trackers",
  "obj": [
   {
    "t": "use",
    "what": "xha_5_0",
    "n": 1,
    "label": "The old border stone turned round"
   },
   {
    "t": "kill",
    "m": "cliffkite",
    "n": 4,
    "label": "Cliffscream Kites kept off the border stone"
   }
  ],
  "nodes": [
   {
    "what": "xha_5_0",
    "kind": "stones",
    "act": "Turn",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "There is a red stone in the canyon with Gran's mark on it. It faces south, so that the Empress could read it. I would like you to turn it round, because now it is only our side that needs to be told. And I have written the last page of the notebook. It says, \"It is done. You were not scared. You were first.\" Tell Garrick that he can put up his sign. He will know which one.",
  "prog": "Turn the old border stone in Scorpion Canyon, then tell Garrick Redhand to put up his sign.",
  "done": "\"NOT PAST THE RED ROCK. PLEASE.\" There. That's thirty years late. I know that there's nothing down there now, Warden. That isn't why you put up a sign like that. You put it up so that the next fool with a shovel stops and asks somebody WHY.",
  "item": {
   "n": "Gran's Unthrown Spear",
   "k": "w",
   "r": 4,
   "l": 36,
   "d": 111
  }
 },
 {
  "id": "xhb_1",
  "name": "The Best Honey in the World",
  "giver": "garrick",
  "req": [],
  "lv": 34,
  "tale": "A Spoonful of Amber",
  "obj": [
   {
    "t": "collect",
    "what": "xhb_1_0",
    "n": 4,
    "label": "Pots of amber honey collected"
   },
   {
    "t": "talk",
    "who": "vey",
    "n": 1,
    "label": "Speak with Vey Sandstep",
    "say": "You are humming, Warden. The whole post is humming, and it is all on one note. And Garrick has not sworn since Tuesday. I followed a beetle that had been at one of those honey pots. It walked in a circle for an hour. Then it walked south, in a perfectly straight line, and it was smiling. I did not know that they could. Go and take that spoon away from him."
   }
  ],
  "nodes": [
   {
    "what": "xhb_1_0",
    "kind": "keg",
    "act": "Collect",
    "x": 119.09,
    "z": 382.64,
    "r": 1.169,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 119.09,
   "z": 382.64,
   "r": 1.637
  },
  "offer": "Warden! Come in! Have some honey! The lads found it at the bottom of shaft four, in big yellow lumps, and it's WONDERFUL. I haven't had a cross word with anyone all week. Mmmm. Are we getting any work done? Do you know, I haven't checked. Mmmm. Some of the pots have rolled off somewhere, so would you bring them back? And have a spoonful! No? Then there's more for me. Mmmm.",
  "prog": "Collect the pots of amber honey around Redcliff Post. Do not eat any. Then speak with Vey Sandstep.",
  "done": "What do you mean, \"put down the spoon\"? You put down the... Ow. OW! Oh, my HEAD. ... What day is it? Where are my boots? And why are there blisters all over my hands?"
 },
 {
  "id": "xhb_2",
  "name": "Shaft Four",
  "giver": "garrick",
  "req": [
   "xhb_1"
  ],
  "lv": 35,
  "tale": "A Spoonful of Amber",
  "obj": [
   {
    "t": "loot",
    "m": "shardling",
    "item": "Amber-crusted pickaxe head",
    "n": 4,
    "ch": 0.6,
    "label": "Pickaxe heads pried from the shardlings"
   },
   {
    "t": "collect",
    "what": "xhb_2_1",
    "n": 4,
    "label": "Drops of honey followed"
   },
   {
    "t": "talk",
    "who": "lin",
    "n": 1,
    "label": "Speak with Lin Asharra",
    "say": "I have seen that smile before, Warden. It was on my own face. You feel warm, and somebody kind tells you to dig, so you dig. But what are they digging toward? Has anybody asked them? In my experience, that is the question that you must not leave until the end."
   }
  ],
  "nodes": [
   {
    "what": "xhb_2_1",
    "kind": "crumbs",
    "act": "Follow",
    "x": 119.09,
    "z": 382.64,
    "r": 1.169,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 119.09,
   "z": 382.64,
   "r": 1.637
  },
  "offer": "I have forty men with blisters, and not one of them remembers picking up a pick. And eleven more are missing! Shaft four ought to be thirty paces deep. I measured it this morning, and it's three HUNDRED, and it runs straight south. My lads never dig straight! Find their tools, and see where that honey is dripping. And ask Lin at Ashcamp. She knows all about being happy for no reason.",
  "prog": "Pry the miners' tools from the Mesa Shardlings, follow the trail of honey, then ask Lin Asharra at Ashcamp.",
  "done": "They've been digging in their sleep, straight toward the scorpions' hive under the mountain. The bugs didn't have to come and get us, Warden. We've been digging them a road to our own beds! Something in that hive puts it in the honey. It isn't feeding us. It's SEASONING us!"
 },
 {
  "id": "xhb_3",
  "name": "The Hive Guardian",
  "giver": "garrick",
  "req": [
   "xhb_2"
  ],
  "lv": 35,
  "tale": "A Spoonful of Amber",
  "obj": [
   {
    "t": "collect",
    "what": "xhb_3_0",
    "n": 4,
    "label": "Miners' helmets found"
   }
  ],
  "nodes": [
   {
    "what": "xhb_3_0",
    "kind": "relic",
    "act": "Find",
    "x": 3056,
    "z": 6888,
    "r": 14,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_hive_1"
  ],
  "area": {
   "x": 3056,
   "z": 6888,
   "r": 23
  },
  "offer": "My eleven lads must have walked right into that hive. I have two jobs for you, and I'll say them both at once, before I want another spoonful. The first is the big beast at the gate, in the Comb Halls. It lets people IN, but I'll bet that it doesn't let them out. Knock it down. And look for my men's helmets. If you find a helmet, then shout. Somebody may shout back.",
  "prog": "Defeat the Hive Guardian in the Comb Halls of the Stingdeep Hive, and look for the miners' helmets.",
  "done": "Nine of them came up the shaft at supper time! They were all sticky, and none of them would look at me, and I shouted at every single one! I've never been so happy. No, I mean really happy. The ordinary sort, with a headache."
 },
 {
  "id": "xhb_4",
  "name": "Venomweaver",
  "giver": "garrick",
  "req": [
   "xhb_2"
  ],
  "lv": 36,
  "tale": "A Spoonful of Amber",
  "obj": [
   {
    "t": "use",
    "what": "xhb_4_0",
    "n": 4,
    "label": "Venom vats smashed"
   }
  ],
  "nodes": [
   {
    "what": "xhb_4_0",
    "kind": "keg",
    "act": "Smash",
    "x": 2944,
    "z": 6894,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_hive_2"
  ],
  "area": {
   "x": 2944,
   "z": 6894,
   "r": 20
  },
  "offer": "The second job is whatever cooks that honey. Vey calls it the Venomweaver, and says that it spins the stuff, like toffee. It sits by the Guardian's Gate. Every beast in this canyon has been eating it. That's why the kites scream, and the scorpions march, and my men hum. Smash its vats, and then smash IT. And for pity's sake, don't lick your fingers.",
  "prog": "Smash the vats in the hive, and defeat Venomweaver at the Guardian's Gate.",
  "done": "The humming has stopped. I didn't even notice that it was still going on until it wasn't. ... It's very quiet, isn't it? Everyone feels terrible. MARVELLOUS! Back to work!"
 },
 {
  "id": "xhb_5",
  "name": "Ordinary Tuesday",
  "giver": "garrick",
  "to": "vey",
  "req": [
   "xhb_3",
   "xhb_4"
  ],
  "lv": 36,
  "tale": "A Spoonful of Amber",
  "obj": [
   {
    "t": "talk",
    "who": "osric",
    "n": 1,
    "label": "Speak with Osric Vane",
    "say": "Two of your miners walked into my camp and saluted me. They'd missed the turning. They said that they were \"following the warm\". I gave them water, and I shouted at them until they cried, and then they thanked me. They're good lads. I've sent them home. Tell Garrick that he has all eleven."
   },
   {
    "t": "collect",
    "what": "xhb_5_1",
    "n": 5,
    "label": "Bitter herbs picked"
   }
  ],
  "nodes": [
   {
    "what": "xhb_5_1",
    "kind": "goldherb",
    "act": "Pick",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "We're still two men short, but Osric sent word that he has something of mine at Ashcamp. Go and see what it is. And on the way back, pick me the most horrible, bitter herbs that you can find. My lads say that nothing tastes of anything since the honey. So I'm going to make them a tea so foul that they'll remember they have a tongue! Give the first cup to Vey.",
  "prog": "Ask Captain Osric at Ashcamp about the last two miners, pick bitter herbs in the canyon, then take a cup to Vey.",
  "done": "... That is the worst thing that I ever had in my mouth. It is like licking a gate. ... Is there more? You know, I think that he is on to something, Warden. The honey tasted as if nothing would ever go wrong again. This tastes like morning.",
  "item": {
   "n": "The Bitter Cup",
   "k": "c",
   "r": 4,
   "l": 36,
   "cr": 35,
   "rg": 32
  }
 },
 {
  "id": "xsa_1",
  "name": "He Came Down on Wednesday",
  "giver": "oren",
  "req": [],
  "lv": 35,
  "tale": "The Man Who Fell Upward",
  "obj": [
   {
    "t": "collect",
    "what": "xsa_1_0",
    "n": 4,
    "label": "Things that fell from the sky collected"
   },
   {
    "t": "talk",
    "who": "ilsa",
    "n": 1,
    "label": "Speak with Ilsa Ketter",
    "say": "I spoke to your driver. He is quite calm now, but he will not go outdoors. He says that there is a castle up there, and that it is full of jars, as far as you can see. All of them are sealed. A woman made of wind walks up and down between them, and she counts. He asked her what was in the jars, and she started to cry. That is when he fell."
   }
  ],
  "nodes": [
   {
    "what": "xsa_1_0",
    "kind": "feather",
    "act": "Collect",
    "x": -40,
    "z": 292.09,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": 292.09,
   "r": 16.363
  },
  "offer": "There's a tornado over the saltpan, and it hasn't moved in a month! Who ever heard of a tornado that stands still? One of my drivers walked too close, and it took him straight up. Two days later he came down in a tree. We don't HAVE any trees, Warden! Go and see what else has fallen out of it. And talk to Ilsa. He'll only speak to her, because she doesn't say \"there, there\".",
  "prog": "Collect what the tornado has dropped on the Glittering Saltpan, then ask Ilsa Ketter what the driver told her.",
  "done": "These are leaves. GREEN ones! And here's a fish, and it's still wet. And what's this? It's a stopper from a jar, with a crown stamped on it, and there's a drop of something on the cork. ... Warden, I've lived here for sixty years, and I've only smelled this twice. That's RAIN."
 },
 {
  "id": "xsa_2",
  "name": "The Princess Who Asked",
  "giver": "oren",
  "req": [
   "xsa_1"
  ],
  "lv": 36,
  "tale": "The Man Who Fell Upward",
  "obj": [
   {
    "t": "collect",
    "what": "xsa_2_0",
    "n": 4,
    "label": "Old carvings on the saltpan copied"
   },
   {
    "t": "talk",
    "who": "tamsa",
    "n": 1,
    "label": "Speak with Elder Tamsa",
    "say": "You have brought me her picture! That is Zephyrine, the daughter of Pharos, the Sun-King. This land was still green then. But he told the sun to stand still, and everything began to dry. She went to him and said, \"Father, the gardens are thirsty,\" and he did not even look up. She asked him for a hundred days. Then she took all the rain, every drop, up to where he could not reach it. She said that she would bring it back when he said please. ... He never did, Warden. She is still waiting. That is why there is a desert."
   }
  ],
  "nodes": [
   {
    "what": "xsa_2_0",
    "kind": "stones",
    "act": "Copy",
    "x": -40,
    "z": 292.09,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": 292.09,
   "r": 16.363
  },
  "offer": "Somebody has got our rain in a jar, Warden! All of it! My father drove camels through here, and so did his father, and they both said, \"It has always been like this.\" It has NOT! There are old carvings out on the saltpan. I've used them to sit on. Copy them, and take them to old Tamsa. She'll know who that crown belongs to. She remembers things from before she was born, and it's very unnerving.",
  "prog": "Copy the carvings on the Glittering Saltpan, then take them to Elder Tamsa by the Sunken Temple.",
  "done": "So she has been offended for two thousand years? I work with camels, so I know what that's like. Beatrice once didn't speak to me for a month because of a hat. But the whole desert died of it, Warden! And now that wind has grown so strong that it takes people. This month it took my driver. Next month it'll take my road."
 },
 {
  "id": "xsa_3",
  "name": "Into the Eye of the Storm",
  "giver": "oren",
  "req": [
   "xsa_2"
  ],
  "lv": 36,
  "tale": "The Man Who Fell Upward",
  "obj": [
   {
    "t": "collect",
    "what": "xsa_3_0",
    "n": 5,
    "label": "Rain jars opened"
   }
  ],
  "nodes": [
   {
    "what": "xsa_3_0",
    "kind": "keg",
    "act": "Open",
    "x": 2942,
    "z": 5192,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_storm_0"
  ],
  "area": {
   "x": 2942,
   "z": 5192,
   "r": 20
  },
  "offer": "You have to go up through that tornado. My driver says that it doesn't hurt. He says it's like being sneezed. I have two things to ask, and I'll say them loudly, so that you hear both. First, there are the Cloud Wardens. They were her palace guard, and they've forgotten how to stop. Clear out ten of those. And the JARS! There are some by the bridge! Pull out the stoppers! Pull out all of them!",
  "prog": "Step into the tornado on the Glittering Saltpan. Defeat ten Cloud Wardens, and open the rain jars on the Windswept Bridge.",
  "done": "I was standing outside just now, and something hit me on the head. I thought it was a bird. I looked up, and it hit me in the eye. ... It was a drop of rain, Warden! Is that all of it? No? There's MORE?"
 },
 {
  "id": "xsa_4",
  "name": "Zephyrine, the Storm Queen",
  "giver": "oren",
  "req": [
   "xsa_2"
  ],
  "lv": 38,
  "tale": "The Man Who Fell Upward",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_storm_3"
  ],
  "offer": "The second thing is the queen. I tried to do it kindly. I sent a letter up on a kite, and I said \"please\". I said it from all of us. The kite came down in very small bits. I think that it has been too long, and there's nothing left up there but anger with a crown on. Be careful, because she calls down lightning. And if you get the chance, tell her that her father was a fool. He should have looked up.",
  "prog": "Zephyrine waits on the Storm Throne, at the end of the Eye of the Storm.",
  "done": "The tornado is gone, and the sky is... What IS that? What's all that grey? Is it coming HERE? SOMEBODY! GET THE CAMELS IN! ... No! DON'T get the camels in! LEAVE THEM! LET THEM SEE IT!"
 },
 {
  "id": "xsa_5",
  "name": "The First Wet Thursday",
  "giver": "oren",
  "to": "saffa",
  "req": [
   "xsa_3",
   "xsa_4"
  ],
  "lv": 37,
  "tale": "The Man Who Fell Upward",
  "obj": [
   {
    "t": "use",
    "what": "xsa_5_0",
    "n": 4,
    "label": "Flowers on the saltpan looked at"
   },
   {
    "t": "talk",
    "who": "tamsinw",
    "n": 1,
    "label": "Speak with Tamsin Wain",
    "say": "... It's wet. ... I've been sitting here for an hour. I drove through it with my mouth open. ... You can hear it on the canvas. I'd always wondered what the canvas was for."
   }
  ],
  "nodes": [
   {
    "what": "xsa_5_0",
    "kind": "flower",
    "act": "Look at",
    "x": -40,
    "z": 292.09,
    "r": 11.688,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -40,
   "z": 292.09,
   "r": 16.363
  },
  "offer": "It rained on the saltpan for a day and a night! And now people say that something is growing out there, in the salt! I don't dare to go and look, in case it isn't true. You go, and look for me. And see whether Tamsin is all right. She has parked her cart in the middle of the square, and she won't come down. Then tell the Captain that everyone is taking the day off. It's Beatrice's birthday.",
  "prog": "Look at the flowers on the Glittering Saltpan, see to Tamsin Wain, then tell Captain Saffa that everyone is taking the day off.",
  "done": "They're doing WHAT? The whole garrison is out in the square, holding up their helmets to catch it. I went out there to put a stop to it. ... It goes down the back of your neck, Warden. Did you know that? Nobody ever tells you that. ... I've given them until sundown.",
  "item": {
   "n": "Zephyrine's First Raincoat",
   "k": "a",
   "r": 4,
   "l": 37,
   "h": 376
  }
 },
 {
  "id": "xsb_1",
  "name": "No Bell, No Bray",
  "giver": "halim",
  "req": [],
  "lv": 35,
  "tale": "Somebody Stole the Noise",
  "obj": [
   {
    "t": "kill",
    "m": "cliffkite",
    "n": 5,
    "label": "Cliffscream Kites that fled the sky seen off"
   },
   {
    "t": "collect",
    "what": "xsb_1_1",
    "n": 4,
    "label": "Storm-blue feathers picked up"
   }
  ],
  "nodes": [
   {
    "what": "xsb_1_1",
    "kind": "feather",
    "act": "Pick up",
    "x": 100,
    "z": 413.91,
    "r": 12.338,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 100,
   "z": 413.91,
   "r": 17.273
  },
  "offer": "This morning I rang the shrine bell, and it made no sound. I pulled the rope, and I saw the bell swing, and there was nothing. Then the donkey opened his mouth, and nothing came out of him either. He is most upset. And the cliff kites in the canyon are flying low, Warden, as if they were hiding. A kite hides only from something bigger. Would you see what has frightened them?",
  "prog": "See off five Cliffscream Kites in Scorpion Canyon, and pick up the strange feathers there.",
  "done": "This feather is blue, and it is as long as my arm, and it crackles. It is from a harpy. There have been none of those here since the old days. ... I have thanked the donkey for being so patient. He nodded. I had not known that he understood."
 },
 {
  "id": "xsb_2",
  "name": "Everything with a Voice",
  "giver": "halim",
  "req": [
   "xsb_1"
  ],
  "lv": 36,
  "tale": "Somebody Stole the Noise",
  "obj": [
   {
    "t": "talk",
    "who": "saffa",
    "n": 1,
    "label": "Speak with Captain Saffa Dunmore",
    "say": "They took my alarm gong, and the signal horn, and the CHOIR, Warden! They opened their mouths for the evening hymn, and there was no sound at all. Then something with wings flew over us, carrying a sack. I thought that I'd gone deaf. It was the most peaceful evening I've had in years, and I've never been so frightened."
   },
   {
    "t": "talk",
    "who": "osric",
    "n": 1,
    "label": "Speak with Osric Vane",
    "say": "Our drum went quiet last night. It's been broken for two years! Who steals the sound of a broken drum? But my sentry heard it again later. She said that it thundered, out of a clear sky, and she told me, \"Sir, that was our drum. It had the rattle in it.\" So somebody is making thunder out of what they steal."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "Somebody is stealing sounds. It is not only my bell and my donkey. Traders say that the whole road has gone quiet. Could you ask the Captain at Dunehold, and Osric at Ashcamp? Soldiers always know what they have had stolen. I would write to them, but I cannot hear the pen scratch, and it makes me sad.",
  "prog": "Ask Captain Saffa in Dunehold and Captain Osric at Ashcamp what noises have been stolen from them.",
  "done": "So somebody is putting every bell, and every drum, and every scream into one great cloud. Then I know what it is for. This pass has high mountains on both sides. If a storm shouted here, loudly enough, they would come down, first on my shrine and then on Dunehold. That is not a thunderstorm that they are making, Warden. It is a throat.",
  "area": {
   "near": "saffa",
   "r": 14
  }
 },
 {
  "id": "xsb_3",
  "name": "Skreela, Harpy Matriarch",
  "giver": "halim",
  "req": [
   "xsb_2"
  ],
  "lv": 36,
  "tale": "Somebody Stole the Noise",
  "obj": [
   {
    "t": "collect",
    "what": "xsb_3_0",
    "n": 4,
    "label": "Stolen sounds recovered"
   }
  ],
  "nodes": [
   {
    "what": "xsb_3_0",
    "kind": "relic",
    "act": "Recover",
    "x": 2944,
    "z": 5088,
    "r": 14,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_storm_1"
  ],
  "area": {
   "x": 2944,
   "z": 5088,
   "r": 23
  },
  "offer": "The way up is the tornado, over on the saltpan. I have two favours to ask of you. Please take both now, because I do not think that I would be able to call after you. The first is the thief. Her name is Skreela, and all the harpies and kites obey her. She keeps her sack in the Roosts, and there will be sounds in it that belong to people. I would be so glad to have the donkey back.",
  "prog": "Step into the tornado on the Glittering Saltpan. Defeat Skreela in the Harpy Roosts, and recover the stolen sounds.",
  "done": "There! Did you hear that? That was my bell! And that was... Ah. No. That was the donkey. Oh, welcome back, my friend. Yes. Yes, tell me all about it."
 },
 {
  "id": "xsb_4",
  "name": "Thunderhead",
  "giver": "halim",
  "req": [
   "xsb_2"
  ],
  "lv": 37,
  "tale": "Somebody Stole the Noise",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_storm_2"
  ],
  "offer": "The second favour is the throat. They call it Thunderhead. It is in the ring of clouds, in the middle, and it has already flattened two shrines just by clearing it. I came up to this pass because I like the quiet. But I like it when people have stopped talking, not when somebody has taken their voices. Go and give it a sore throat, Warden.",
  "prog": "Thunderhead gathers in the Thunder Ring of the Eye of the Storm.",
  "done": "I heard it go. There was one great big bang, and then hundreds of little sounds, all over the sky, running off home. I heard a baby laughing, and somebody's kettle, and somebody saying \"bless you\". It took until the evening for all of them to go by."
 },
 {
  "id": "xsb_5",
  "name": "It Had the Rattle in It",
  "giver": "halim",
  "to": "osric",
  "req": [
   "xsb_3",
   "xsb_4"
  ],
  "lv": 36,
  "tale": "Somebody Stole the Noise",
  "obj": [
   {
    "t": "use",
    "what": "xsb_5_0",
    "n": 1,
    "label": "The shrine lamp lit to a proper bell"
   },
   {
    "t": "talk",
    "who": "saffa",
    "n": 1,
    "label": "Speak with Captain Saffa Dunmore",
    "say": "My choir is back, all forty of them. They sang for two hours, and the third tenor is still flat. I had forgotten that he was flat. I stood at the back, and I was so pleased to hear it that I had to go away and inspect something."
   }
  ],
  "nodes": [
   {
    "what": "xsb_5_0",
    "kind": "post",
    "act": "Light",
    "x": 57.82,
    "z": 196.82,
    "r": 1,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": 58.36,
   "z": 222.82,
   "r": 29.091
  },
  "offer": "There was one sound left at the bottom of the sack. It is not mine, and it does not belong to Dunehold. It goes \"dum, dum, BZZT\". I believe that it is Captain Osric's drum. Would you take it to him? Light the shrine lamp on your way out, and I shall ring the bell for you. And ask Captain Saffa whether everyone in the town has got their voices back.",
  "prog": "Light a lamp on the Sunward Pass, ask Captain Saffa about her choir, then take the drum's voice to Captain Osric.",
  "done": "Dum, dum, BZZT. ... That's it. That's our rattle. I was going to have it mended, you know. I had the form filled in. But nine soldiers have marched behind that awful noise for two years, Warden, and last night, without it, they couldn't find the step. ... Leave it. Leave it broken. That's an order.",
  "item": {
   "n": "The Matriarch's Loudest Feather",
   "k": "w",
   "r": 4,
   "l": 36,
   "d": 111
  }
 },
 {
  "id": "xva_1",
  "name": "Every One of Them Smiling",
  "giver": "tamsa",
  "req": [],
  "lv": 37,
  "tale": "Is It Still Noon?",
  "obj": [
   {
    "t": "loot",
    "m": "sleeper",
    "item": "Gilded death mask",
    "n": 5,
    "ch": 0.6,
    "label": "Gilded death masks taken"
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "The Dustwrapped Sleepers have started to walk in the daytime. They go round and round the temple, Warden, and they are all looking up at the sun. I thought that the cult had woken them. But last night I dreamed about their golden masks, and in my dream every mask had the same face. Bring me some of them. I want to see if I have gone silly.",
  "prog": "Take the death masks from the Dustwrapped Sleepers by the Sunken Temple.",
  "done": "It is the same face, on every one. It is a young man with his eyes shut tight, and he is smiling. That is Pharos, the Sun-King. He had his own face put on everybody in his kingdom, so that he would know somebody when he woke up. ... You only do that if you are planning to wake up, Warden.",
  "area": {
   "r": 14
  }
 },
 {
  "id": "xva_2",
  "name": "A Boy and a Lamp",
  "giver": "tamsa",
  "req": [
   "xva_1"
  ],
  "lv": 38,
  "tale": "Is It Still Noon?",
  "obj": [
   {
    "t": "collect",
    "what": "xva_2_0",
    "n": 4,
    "label": "Fallen wall carvings read"
   },
   {
    "t": "talk",
    "who": "lin",
    "n": 1,
    "label": "Speak with Lin Asharra",
    "say": "They taught us this story at the temple. \"The Sun-King, who defeated the night!\" But they left out this part. Here is a small boy in bed, and his nurse is holding a lamp. In this one the lamp has blown out. And here they are taking the nurse away. They put her to death, Warden, for letting it get dark. He was six years old, and he had to watch. So when he was king, he made sure that it would never get dark again. And we PRAYED to that."
   }
  ],
  "nodes": [
   {
    "what": "xva_2_0",
    "kind": "stones",
    "act": "Read",
    "x": -80,
    "z": 407,
    "r": 7.792,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -80,
   "z": 407,
   "r": 10.909
  },
  "offer": "I want to know why Pharos is so afraid of sleeping. The front of the temple shows only his victories. But the back wall fell down a long time ago, and it is lying along the road, and nobody ever bothers to read the back of anything. Look at the carvings there, and then ask Lin what she makes of them. She knows every prayer that they had. I would like to know what they left out.",
  "prog": "Read the fallen carvings along the temple road, then ask Lin Asharra about them.",
  "done": "So that is it. He told the sun to stand still, and when it would not, he hid all of his people under the ground. He gave them gold ceilings and a thousand lamps, and he told them that it was noon. All of this, the desert and the cult, comes from one little boy who will not let anybody turn out the light. And Solenne's stolen names have woken him, Warden. The next time that he tells the sun to stop, he will be strong enough to make it listen."
 },
 {
  "id": "xva_3",
  "name": "Into the Sunken Vaults",
  "giver": "tamsa",
  "req": [
   "xva_2"
  ],
  "lv": 38,
  "tale": "Is It Still Noon?",
  "obj": [
   {
    "t": "collect",
    "what": "xva_3_0",
    "n": 5,
    "label": "False suns taken down"
   }
  ],
  "nodes": [
   {
    "what": "xva_3_0",
    "kind": "relic",
    "act": "Take down",
    "x": 3058,
    "z": 4592,
    "r": 11,
    "n": 5,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_vaults_0"
  ],
  "area": {
   "x": 3058,
   "z": 4592,
   "r": 20
  },
  "offer": "The stairs go down in front of the pyramid. There are two things to do there, and I will tell you both now, because it is always noon down there, and you will lose track of the time. The first is his guards. They swore to stand for as long as it was day, and it has been a very long day. Relieve ten of them. And take down the little gold suns in the Hall of Mirrors. Let those people have an evening.",
  "prog": "Descend into the Sunken Vaults in front of the pyramid. Relieve ten vault guards, and take down the false suns in the Hall of Mirrors.",
  "done": "I dreamed about them this afternoon. I saw a whole row of guards with their boots off. One of them said, \"Is it really over?\" And I said, \"Go home, dear, it is late.\" He was so pleased!"
 },
 {
  "id": "xva_4",
  "name": "Pharos, the Undying Sun-King",
  "giver": "tamsa",
  "req": [
   "xva_2"
  ],
  "lv": 40,
  "tale": "Is It Still Noon?",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_vaults_3"
  ],
  "offer": "The second thing is the boy himself. He is at the end, under the biggest lamp of them all. I am sorry for him, and you must stop him, and both of those are true at the same time. I have been an oracle for forty years, and that is most of what I have learned. He burned all the green out of this land, and he would burn the rest of it, too, so that he need not see one shadow on his wall. Watch for the red ring. And if you can, leave him a small light. Not a big one.",
  "prog": "Pharos waits in the Sun-King's Tomb, at the very end of the Sunken Vaults.",
  "done": "Pharos is gone, and the light of the pyramid is only light now. ... Did he ask you whether it was still noon? And what did you say to him? ... Yes. That was the right thing to say."
 },
 {
  "id": "xva_5",
  "name": "A Night-Light",
  "giver": "tamsa",
  "to": "lin",
  "req": [
   "xva_3",
   "xva_4",
   "an_6"
  ],
  "lv": 39,
  "tale": "Is It Still Noon?",
  "obj": [
   {
    "t": "use",
    "what": "xva_5_0",
    "n": 1,
    "label": "A very small lamp lit"
   }
  ],
  "nodes": [
   {
    "what": "xva_5_0",
    "kind": "post",
    "act": "Light",
    "x": -66,
    "z": 430.64,
    "r": 4.545,
    "n": 1,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -66,
   "z": 430.64,
   "r": 6.363
  },
  "offer": "You have ended the oldest evil in this desert, Warden. Now I should like you to do one silly thing for me. Put a lamp out in that yard, only a little one. It is not there to keep the dark away. It is there so that somebody who wakes up in the middle of the night can see where the door is. That is all that his nurse wanted to do. Then tell Lin about it. She will either laugh at me, or she will not.",
  "prog": "Light a very small lamp in the yard of the Sunken Temple, then tell Lin Asharra.",
  "done": "... You lit a night-light, for him? ... My daughter had one of those. It was in the shape of a camel. ... I will go up there in the evenings and see to the oil. No, it is no trouble. Somebody ought to be there when it gets dark, Warden, just to say that it does that, and that it stops again.",
  "item": {
   "n": "The Nurse's Little Lamp",
   "k": "c",
   "r": 4,
   "l": 39,
   "cr": 38,
   "rg": 35
  }
 },
 {
  "id": "xvb_1",
  "name": "Warm Money",
  "giver": "lin",
  "req": [],
  "lv": 37,
  "tale": "It Wants Its Change",
  "obj": [
   {
    "t": "loot",
    "m": "cultist",
    "item": "Warm sun coin",
    "n": 5,
    "ch": 0.6,
    "label": "Warm sun coins taken"
   },
   {
    "t": "talk",
    "who": "nadira",
    "n": 1,
    "label": "Speak with Nadira Palmward",
    "say": "Yes, a trader paid me with one of those. I put it in a jar on Monday, and by Tuesday it was on the windowsill. By Wednesday it had got as far as the door. I'm not a fanciful woman, Warden, so I nailed it to the table. On Thursday there was only the nail."
   }
  ],
  "nodes": [],
  "asks": [],
  "offer": "When I was with the temple, I helped to pay for things: caravans, collars, people's silence. We always paid in gold coins with a sun on them. There was always more, and nobody asked where it came from. I should have asked. So I am asking now. Take some of those coins from the cultists and hold one in your hand. Then ask Nadira in Palmwell. She was paid with one last week, and she says that something is wrong with it.",
  "prog": "Take sun coins from the Sunscorned Cultists, then ask Nadira Palmward in Palmwell about hers.",
  "done": "It is warm. I used to like that. I thought that it was holiness. ... And it is moving, Warden. Look at them. I put five of them on the table, and all five have turned round to face the pyramid. They want to go home.",
  "area": {
   "near": "nadira",
   "r": 14
  }
 },
 {
  "id": "xvb_2",
  "name": "Five Hundred Thousand Scales",
  "giver": "lin",
  "req": [
   "xvb_1"
  ],
  "lv": 38,
  "tale": "It Wants Its Change",
  "obj": [
   {
    "t": "kill",
    "m": "tguard",
    "n": 5,
    "label": "Temple Wardens put off the scent"
   },
   {
    "t": "collect",
    "what": "xvb_2_1",
    "n": 3,
    "label": "Temple pay chests searched"
   },
   {
    "t": "talk",
    "who": "yusel",
    "n": 1,
    "label": "Speak with Yusel the Tinker",
    "say": "Don't ask me about sun gold! ... All right. I once had a sackful. I bit one, to see if it was real, and it bit me back! So I looked at it through my glass, and those aren't coins, Warden. They're curved, and they fit over each other like roof tiles. Have you ever seen a snake, very, VERY close? I gave the whole sack to a man that I didn't like, and I've felt bad about him ever since."
   }
  ],
  "nodes": [
   {
    "what": "xvb_2_1",
    "kind": "crate",
    "act": "Search",
    "x": -66,
    "z": 430.64,
    "r": 4.545,
    "n": 3,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -66,
   "z": 430.64,
   "r": 6.363
  },
  "offer": "There are pay chests in the temple yard. I carried them there myself. Search them, and tell me what is left inside. And look at the locks. I want to know whether somebody broke in, or whether something broke out. The Temple Wardens will not be pleased with you. Then go and see Yusel. He has handled more bad money than anyone else alive, and he has recently started to tell the truth.",
  "prog": "Search the pay chests in the temple yard, deal with the Temple Wardens, then ask Yusel the Tinker about sun gold.",
  "done": "They are scales. We paid this whole desert with pieces of a snake, Warden. It lies on the king's treasure, and it lets a few of them go, and every scale knows the way back. Now it wants them all home again, and it will come and fetch them, out of every purse and every jar. There was once a village by the salt that took our gold. I was told that the people there had moved."
 },
 {
  "id": "xvb_3",
  "name": "Akhet, the Vault Warden",
  "giver": "lin",
  "req": [
   "xvb_2"
  ],
  "lv": 38,
  "tale": "It Wants Its Change",
  "obj": [
   {
    "t": "collect",
    "what": "xvb_3_0",
    "n": 4,
    "label": "Pages of the vault's accounts taken"
   }
  ],
  "nodes": [
   {
    "what": "xvb_3_0",
    "kind": "paper",
    "act": "Take",
    "x": 2944,
    "z": 4494,
    "r": 11,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "old": [
   "dg_vaults_1"
  ],
  "area": {
   "x": 2944,
   "z": 4494,
   "r": 20
  },
  "offer": "That snake lies under the pyramid, in the Sunken Vaults. I have two names for you, and I would like you to have both before you go down. The first is Akhet, who built the vaults. When he had finished, they walled him up inside, so that he could not tell anybody the way. He has kept the king's accounts ever since, out of spite. Bring me those books, Warden. I want to know the name of everybody who was paid.",
  "prog": "Defeat Akhet in the Hall of Kings, in the Sunken Vaults, and take the accounts from the Treasury.",
  "done": "Here is Oren's caravan. \"Twenty-two walkers, paid in full.\" And here is... \"One child. Paid to the mother: joy.\" ... No, I am all right. I have only read that line four times. I would rather see it written down. When a thing is written down, one can answer it."
 },
 {
  "id": "xvb_4",
  "name": "The Gilded Serpent",
  "giver": "lin",
  "req": [
   "xvb_2"
  ],
  "lv": 39,
  "tale": "It Wants Its Change",
  "obj": [],
  "nodes": [],
  "asks": [],
  "old": [
   "dg_vaults_2"
  ],
  "offer": "The second name is the Gilded Serpent. It is coiled up in the middle of the vaults. It has bought kings and generals, and it has bought me. It never had to bite anyone. It only had to be generous. Everything that the cult did in this desert was paid for with its scales. You have some of them in your own purse, Warden. Everybody has. So if it jingles, do not listen.",
  "prog": "The Gilded Serpent lies in the Serpent's Coil, in the middle of the Sunken Vaults.",
  "done": "They went cold, Warden, every one of them, at the same moment, on the table in front of me. Now it is only gold. I have never been so glad to see something be worth so little."
 },
 {
  "id": "xvb_5",
  "name": "Paid in Full",
  "giver": "lin",
  "to": "nadira",
  "req": [
   "xvb_3",
   "xvb_4"
  ],
  "lv": 39,
  "tale": "It Wants Its Change",
  "obj": [
   {
    "t": "collect",
    "what": "xvb_5_0",
    "n": 4,
    "label": "Chests of cold gold packed"
   },
   {
    "t": "talk",
    "who": "osric",
    "n": 1,
    "label": "Speak with Osric Vane",
    "say": "She has a page for every family in this desert, and she was up all night with them. I told her that nobody would blame her if she kept some of that gold. She hasn't got a spare pair of shoes! She looked at me, Warden. I've been looked at by sergeants, and it was nothing like that. ... So I've ordered her some shoes. I put them down as \"ammunition\"."
   }
  ],
  "nodes": [
   {
    "what": "xvb_5_0",
    "kind": "crate",
    "act": "Pack",
    "x": -100,
    "z": 392.09,
    "r": 3.377,
    "n": 4,
    "once": true
   }
  ],
  "asks": [],
  "area": {
   "x": -100,
   "z": 392.09,
   "r": 4.728
  },
  "offer": "I have the accounts, so now I know who was paid, and who it was that suffered for it. The gold will not bring anyone back. But it will buy roofs, and wells, and goats. Help me to pack it, and ask Captain Osric whether I may borrow a mule. The first chest goes to Nadira in Palmwell. Tell her that it is her change. Tell her that somebody gave her the wrong amount.",
  "prog": "Pack the cold gold around Ashcamp, ask Captain Osric for a mule, then tell Nadira Palmward in Palmwell.",
  "done": "... This is a lot of goats. ... I put one of those coins on the windowsill, Warden, just to see. It's been there all day, and it hasn't moved. Tell Lin that there's a room for her here. It has a good door, and it opens from the inside. She'll know what I mean. Say that I'm not being generous. Say that I need someone who can do sums.",
  "item": {
   "n": "The Coin That Stayed Put",
   "k": "c",
   "r": 4,
   "l": 39,
   "cr": 38,
   "rg": 35
  }
 }
];
export const TALE_CHAT = [
 {
  "npc": "maren",
  "after": "sv_8",
  "text": "I say good night to Lark every evening. This morning my shoes were lined up by the door. I didn't line them up."
 },
 {
  "npc": "pip",
  "after": "sv_2",
  "text": "Two polite men in grey! One says sorry and one says thank you. If a third one turns up and says \"after you\", I'm moving to Wayrest."
 },
 {
  "npc": "pip",
  "after": "sv_6",
  "text": "I've worked out how to be a detective. You look at a thing for ages, and you go \"Hmm.\" Watch. Hmm. ... It's a bucket."
 },
 {
  "npc": "tobbin",
  "after": "sv_5",
  "text": "I count the people in that painting every morning now. Ten. Ten. Still ten. Good morning, all."
 },
 {
  "npc": "ysolde",
  "after": "sv_2",
  "text": "It was a good sandwich. That's all I have to say. He had cut the crusts off."
 },
 {
  "npc": "hedda",
  "after": "gw_7",
  "text": "I put in more pepper. There. Are you happy now, Grandmother? ... She's never happy. It's wonderful."
 },
 {
  "npc": "corwin",
  "after": "gw_6",
  "text": "I tell Bettany about my day. She was always the funny one. I leave a gap where she would have said something rude."
 },
 {
  "npc": "pike",
  "after": "qz_6",
  "text": "I touch the stone when I walk past. For luck. If you tell the lads, you'll be IN it."
 },
 {
  "npc": "lise",
  "after": "qz_5",
  "text": "Two hundred and eighteen names read. I say them out loud while I work. The beetles have stopped to listen."
 },
 {
  "npc": "wenna",
  "after": "gj_6",
  "text": "I told Osk about you. He says that you have a face like a potato. It's the nicest thing he says about anybody."
 },
 {
  "npc": "tamsin",
  "after": "gj_6",
  "text": "She hums now. Wenna. It's terrible. I wouldn't stop her for the world."
 },
 {
  "npc": "aldous",
  "after": "ec_6",
  "text": "I play her at cards every night. Two chairs, two hands. I lose. I don't know HOW I lose, but she's delighted."
 },
 {
  "npc": "brann",
  "after": "ec_1",
  "text": "I made a new left arm for that chair. Oak. Let us see her laugh THAT one off."
 },
 {
  "npc": "greta",
  "after": "ec_6",
  "text": "Ulla's chair was pushed back this morning. Boots on my hearth again, I expect. Mud everywhere. I haven't wiped it up."
 },
 {
  "npc": "halvard",
  "after": "ec_6",
  "text": "I don't eat the forty-first bowl any more. I miss it, Warden. I got TWO suppers for thirty years."
 },
 {
  "npc": "brannoc",
  "after": "ec_3",
  "text": "I have ordered onions for the feast this year. Proper ones. So that I have an excuse."
 },
 {
  "npc": "tova",
  "after": "tg_7",
  "text": "They skate at night. Three of them. I leave out some hot tea on the ice, and in the morning it is gone."
 },
 {
  "npc": "hesk",
  "after": "tg_8",
  "text": "Ylva says that I snore. I say that SHE snores. We've asked the ice, and it says both of us."
 },
 {
  "npc": "mott",
  "after": "tg_5",
  "text": "I found another parcel out the back. \"For whoever is reading this.\" I don't LIKE it, Warden. I put it back."
 },
 {
  "npc": "ylva",
  "after": "tg_8",
  "text": "Did you know that Hesk hums when she's wrong? She has been humming since Tuesday."
 },
 {
  "npc": "ostrava",
  "after": "np_7",
  "text": "I keep the cards. In order. By how much they annoyed me."
 },
 {
  "npc": "runa",
  "after": "np_7",
  "text": "That file he left me sings when I use it. Skipping songs. I catch myself hopping."
 },
 {
  "npc": "quenn_gate",
  "after": "",
  "text": "They asked me whether I was Dawnward or Duskward. I said that I was the one with the broom."
 },
 {
  "npc": "quenn_gate",
  "after": "",
  "text": "I do like your boots. Somebody has mended them with a great deal of love. Was it you?"
 },
 {
  "npc": "quenn_gate",
  "after": "",
  "text": "The guards asked me to escape, as a drill. I got as far as the kitchens, and I did the washing up."
 },
 {
  "npc": "quenn_gate",
  "after": "",
  "text": "I have never got the hang of being a criminal. One feels one ought to have a cloak."
 },
 {
  "npc": "nessa",
  "after": "bb_6",
  "text": "About those candles. I haven't told anybody. And I don't feel any DIFFERENT, so stop looking at me like that."
 },
 {
  "npc": "tull",
  "after": "bb_6",
  "text": "They say \"Present\" every night now. One of them says \"Present, unfortunately.\" I think that is Brother Pell."
 },
 {
  "npc": "iska",
  "after": "bb_6",
  "text": "Sixty-one candles out there, every night. I wrote it in my report this time. I underlined it."
 },
 {
  "npc": "orvel",
  "after": "bb_6",
  "text": "The house is so noisy now. Sixty-one of them, and not one of them will wipe his feet. I'm so very happy."
 },
 {
  "npc": "halim",
  "after": "cv_5",
  "text": "I leave a little lamp for the moths, over there, so that Yusuf can have some peace. He was right. They ARE horrible."
 },
 {
  "npc": "nadira",
  "after": "wl_7",
  "text": "The well told me a joke this morning. It was a thousand years old. It was about a goat. It still WORKS."
 },
 {
  "npc": "tobi",
  "after": "wl_7",
  "text": "Uncle Bread says hello. I mean the well does. I mean, he does. You know what I mean."
 },
 {
  "npc": "mara",
  "after": "wl_5",
  "text": "He wasn't killed. He was kept company. I've had to throw away six hundred pages, and I've never been so pleased."
 },
 {
  "npc": "garrick",
  "after": "rh_5",
  "text": "Merrick came to supper. He stole a spoon. I've never been so happy to be robbed."
 },
 {
  "npc": "saffa",
  "after": "an_4",
  "text": "Every bed in my barracks is full. I went round and I counted them, twice. And then I counted them once more, for me."
 },
 {
  "npc": "oren",
  "after": "an_4",
  "text": "Nadia is STILL embarrassed. I say \"I shouted down a temple for you.\" She says \"Everyone HEARD, father.\" YES!"
 },
 {
  "npc": "osric",
  "after": "an_4",
  "text": "The drum has been mended. Nobody will say who did it. There was a CARD on it."
 },
 {
  "npc": "lin",
  "after": "an_5",
  "text": "She sang all night long. Verse eleven is about YOU now, Warden. I am so sorry. It rhymes with \"wardrobe\"."
 },
 {
  "npc": "quenn",
  "after": "",
  "text": "I packed for the end of the world, and I forgot sandwiches."
 },
 {
  "npc": "quenn",
  "after": "",
  "text": "I have been to every town in the land, and I have never been to a party in one. Does one bring a chair?"
 },
 {
  "npc": "maren",
  "after": "ls_6",
  "text": "Do you know what he wrote on my card? \"Lovely hat.\" Three hundred years of practice, that man."
 },
 {
  "npc": "pip",
  "after": "ls_6",
  "text": "Alder checks my posts with a little spirit level. He never says that they're crooked. He just says \"Ah.\""
 },
 {
  "npc": "ysmay",
  "after": "ls_6",
  "text": "The lantern feels different now. As if there is somebody in it who WANTS to be up late."
 },
 {
  "npc": "tamsa",
  "after": "ls_5",
  "text": "I had no dream at all last night. Forty years! I slept like a stone. I did not know what to do with the morning."
 },
 {
  "npc": "quenn",
  "after": "ls_4",
  "text": "Do you know that I have laughed twice today? I made a note of the times."
 },
 {
  "npc": "quenn_home",
  "after": "",
  "text": "I dropped a lantern this morning, and Pip laughed so much that he had to sit down. I had forgotten that dropping things is funny."
 },
 {
  "npc": "quenn_home",
  "after": "",
  "text": "I still write her name every morning. I do not need to. I like how it looks."
 },
 {
  "npc": "quenn_home",
  "after": "",
  "text": "Elder Maren lets me choose the stationery."
 },
 {
  "npc": "quenn_home",
  "after": "",
  "text": "I am learning to be late for things. Yesterday I was late by a whole minute. It was thrilling."
 },
 {
  "npc": "tobbin",
  "after": "sr_5",
  "text": "I had an order from the goose. By post. He wants a VISOR."
 },
 {
  "npc": "wenna",
  "after": "sr_5",
  "text": "SIR Reginald is in the bath. No, you can't see him. He has his helmet on, and nothing else."
 },
 {
  "npc": "hedda",
  "after": "st_5",
  "text": "Greta wrote. \"Turnips enclosed. Your handwriting is as bad as your dumplings.\" I have had it framed."
 },
 {
  "npc": "greta",
  "after": "st_5",
  "text": "The menu says \"Hedda and Greta's\". She let me do the lettering. \"Hedda\" is in VERY small lettering."
 },
 {
  "npc": "jory",
  "after": "wr_5",
  "text": "We had the dinner. Perrin fell in the oasis. He says that he was pushed. He was."
 },
 {
  "npc": "perrin",
  "after": "wr_5",
  "text": "I made a cake for the dinner. It survived the oasis better than I did."
 },
 {
  "npc": "oskar",
  "after": "wr_5",
  "text": "I sat next to Rafi at the dinner. Do you know, he's the funniest one out of all of us? Nine years, and nobody told us."
 },
 {
  "npc": "gunnar",
  "after": "wr_2",
  "text": "The ferret has a hat of his own now. He is on the payroll."
 },
 {
  "npc": "elsie",
  "after": "wr_3",
  "text": "I got my door knob back! I went in through the door! I have missed my own HALLWAY!"
 },
 {
  "npc": "tamsinw",
  "after": "wr_5",
  "text": "I talked all evening at the dinner. I don't know what came over me. I think it was the cake."
 },
 {
  "npc": "rafi",
  "after": "wr_5",
  "text": "They ask me things now! ALL the time! \"Rafi, where is the salt? Rafi, what do you think?\" I think I liked it better outside. ... No, I don't."
 },
 {
  "npc": "pike",
  "after": "tc_4",
  "text": "They call me The Crescent. I pretend that I don't like it."
 },
 {
  "npc": "odo",
  "after": "tc_3",
  "text": "I was a judge for a day. I let everyone off. It's a lot more restful than digging."
 },
 {
  "npc": "maudrey",
  "after": "gr_4",
  "text": "Gerald came to the town meeting. Under the floor. He agreed with me on the drains."
 },
 {
  "npc": "cobb",
  "after": "gr_4",
  "text": "Six people on the tour today! Gerald came up right on time. He BOWED. He has never once bowed to me."
 },
 {
  "npc": "yusel",
  "after": "yc_3",
  "text": "Honest Yusel! This rope is all right! This hat is a bit big! That bowl has a CRACK in it! ... I feel so ALIVE!"
 },
 {
  "npc": "hulda",
  "after": "bf_3",
  "text": "I call him \"Papa\" when he's losing at arm wrestling. He goes completely to pieces."
 },
 {
  "npc": "bjarn",
  "after": "bf_3",
  "text": "Did I ever tell you how I lost these fingers? ... It's a short one, really. It was cold, and she wasn't."
 },
 {
  "npc": "ysolde",
  "after": "wolfcub_4",
  "text": "Button caught her first mouse. Then she apologised to it. I don't know where she gets it from."
 },
 {
  "npc": "corwin",
  "after": "fortyone_4",
  "text": "Wat counts them now. He gets forty every time. I haven't told him that he's leaving somebody out."
 },
 {
  "npc": "pike",
  "after": "normalvoice_4",
  "text": "I'm practising my QUIET voice! This is IT! ... The pony says that it's coming along."
 },
 {
  "npc": "pell",
  "after": "normalvoice_4",
  "text": "My dad wrote back! It's three pages, and it's all in small letters! One bit just says \"water\", and it's underlined!"
 },
 {
  "npc": "tamsin",
  "after": "oneboot_4",
  "text": "Follow the boots. If you see a boot with a foot in it, that's a person. Say good morning."
 },
 {
  "npc": "dagny",
  "after": "nose_4",
  "text": "He says I'm humming again. I'm not humming. ... What was the tune?"
 },
 {
  "npc": "dagny",
  "after": "nose_4",
  "text": "We've put a sign up: \"Baked by Dagny. Smelled by Pell.\""
 },
 {
  "npc": "pell",
  "after": "nose_3",
  "text": "I get paid in buns now! I asked for it! It's in my contract! I wrote the contract in jam!"
 },
 {
  "npc": "halvard",
  "after": "quietcrop_4",
  "text": "Regulation did the night watch. No incidents. She ate one."
 },
 {
  "npc": "ulf",
  "after": "quietcrop_4",
  "text": "The goat came to visit. She ate a sign that said \"Do not feed the goat\"."
 },
 {
  "npc": "signy",
  "after": "blankline_4",
  "text": "A child asked me who Somebody was. I said, \"That's what makes it a good name.\""
 },
 {
  "npc": "tobbin",
  "after": "ashbys_4",
  "text": "Mott sent me a box of gloves. BOTH hands! I had to sit down."
 },
 {
  "npc": "mott",
  "after": "ashbys_4",
  "text": "Ashby and Ashby! He's the second one. It's alphabetical. ... Yes, I know that it's the same name."
 },
 {
  "npc": "tull",
  "after": "othervows_4",
  "text": "Somebody asked me for a promise today. I said, \"Let me think about it.\" I've been giddy ever since."
 },
 {
  "npc": "yusel",
  "after": "firstcup_4",
  "text": "I'm a thief, a cheat, and a scoundrel, and I'd thank you to keep telling people so."
 },
 {
  "npc": "osric",
  "after": "mending_4",
  "text": "Sewing circle, after supper. Bring a needle. That's an order. ... It's a request. It's an order with cake."
 },
 {
  "npc": "lin",
  "after": "mending_4",
  "text": "They argue about thread now. Eleven grown soldiers. I've never been so happy to be interrupted."
 },
 {
  "npc": "noor",
  "after": "darkminutes_4",
  "text": "Marrash brings the oil up now. He waves from every landing. There are six landings."
 },
 {
  "npc": "marrash",
  "after": "darkminutes_4",
  "text": "I rang the bell at sunset exactly. Then I ran up six flights of stairs. I am too old for it. I shall do it again tomorrow."
 },
 {
  "npc": "rasha",
  "after": "darkminutes_4",
  "text": "My last caravan came in at dusk, and the lamp came on just as they reached the bend. Forty people CHEERED! At a lamp!"
 },
 {
  "npc": "pimm",
  "after": "bluepigeons_4",
  "text": "A blue pigeon sat on my head this morning. I didn't move. Neither did she. We had a lovely day."
 },
 {
  "npc": "ashka",
  "after": "bluepigeons_4",
  "text": "That one isn't mine. She's only sitting on my shoulder. She can leave whenever she wants to. ... Don't startle her."
 },
 {
  "npc": "bebo",
  "after": "bluepigeons_4",
  "text": "Clementine's got two dinners, two beds and two names now. Ashka calls her \"You Again\"."
 },
 {
  "npc": "dalia",
  "after": "redpane_4",
  "text": "I ordered six more windows. On the one hand, that's too many. There's no other hand. I just like them."
 },
 {
  "npc": "zafir",
  "after": "redpane_4",
  "text": "Tap your cup for me. ... That's a B flat. Lovely cup. I wouldn't wash it with hot water, though."
 },
 {
  "npc": "dagny",
  "after": "",
  "text": "It's half past the rye. That's nearly quarter to the buns."
 },
 {
  "npc": "dagny",
  "after": "",
  "text": "You can have a fresh one that's hot, or an old one that's cheap. The cheap one's also useful as a doorstop."
 },
 {
  "npc": "dagny",
  "after": "",
  "text": "I get up at two in the morning. I've never seen what the rest of you do with an evening."
 },
 {
  "npc": "dagny",
  "after": "",
  "text": "Down here we say \"Fire keep you\" for hello, and for goodbye, and for \"that's my foot\"."
 },
 {
  "npc": "ulf",
  "after": "",
  "text": "Shh. The little ones have only just gone off to sleep."
 },
 {
  "npc": "ulf",
  "after": "",
  "text": "That's Bernard, that's Agnes, and that's soup. We don't tell Agnes about the soup."
 },
 {
  "npc": "ulf",
  "after": "",
  "text": "I went outside once. There was no ceiling. I didn't care for it at all."
 },
 {
  "npc": "ulf",
  "after": "",
  "text": "People ask me if it's lonely, living with mushrooms. There are nine thousand of us."
 },
 {
  "npc": "signy",
  "after": "",
  "text": "I don't make speeches. I've said so many times, and at some length."
 },
 {
  "npc": "signy",
  "after": "",
  "text": "There was a man called Bjornbjorn Bjornson. I had to order more wall."
 },
 {
  "npc": "signy",
  "after": "",
  "text": "People bring candles. I bring a scraper. We each show our love in our own way."
 },
 {
  "npc": "signy",
  "after": "",
  "text": "Do check the spelling of your own name now and then. You'd be surprised."
 },
 {
  "npc": "pell",
  "after": "",
  "text": "That clanking? That's just pipe four saying hello! If it ever STOPS clanking, run!"
 },
 {
  "npc": "pell",
  "after": "",
  "text": "I've got eleven wrenches, and I've named them all, and I've lost nine! Not the good ones! Well, two of the good ones!"
 },
 {
  "npc": "pell",
  "after": "",
  "text": "Hot air goes up, cold air goes down, and I go home covered in soot! It's a perfect system!"
 },
 {
  "npc": "pell",
  "after": "",
  "text": "Did you know that this whole city's warm because of ONE fire? And about four thousand bits of pipe? And me?"
 },
 {
  "npc": "dalia",
  "after": "",
  "text": "On the one hand, I love both sides of this city. On the other hand, the east side still has my ladder."
 },
 {
  "npc": "dalia",
  "after": "",
  "text": "People ask me if the bridge is safe. I tell them yes. Then I jump up and down on it. Then they stop asking me things."
 },
 {
  "npc": "dalia",
  "after": "",
  "text": "Would you like to know a secret? I'm afraid of heights. I took this job to get over it. That was nineteen years ago."
 },
 {
  "npc": "zafir",
  "after": "",
  "text": "Glass is only sand that's had a very exciting day."
 },
 {
  "npc": "zafir",
  "after": "",
  "text": "I had an apprentice once who sneezed at the wrong moment. We sold it as a duck."
 },
 {
  "npc": "zafir",
  "after": "",
  "text": "Never lend a glassblower your trumpet."
 },
 {
  "npc": "noor",
  "after": "",
  "text": "I've never seen the market open. They tell me it's loud."
 },
 {
  "npc": "noor",
  "after": "",
  "text": "It takes eleven cans of oil every night. This isn't one of the old lanterns, you see. This one goes out if nobody looks after it."
 },
 {
  "npc": "noor",
  "after": "",
  "text": "I can hear the whole city fall asleep from up here. The east side snores."
 },
 {
  "npc": "marrash",
  "after": "",
  "text": "The shadow does not hurry, and it is never late. I have tried to raise three sons like that."
 },
 {
  "npc": "marrash",
  "after": "",
  "text": "A cloudy day is a day off. I have had four."
 },
 {
  "npc": "marrash",
  "after": "",
  "text": "Somebody hung their washing on the Dial last week. For two hours it was officially trousers."
 },
 {
  "npc": "pimm",
  "after": "",
  "text": "I came here for a drink of water once. That was forty years ago. It was very good water."
 },
 {
  "npc": "pimm",
  "after": "",
  "text": "There are a hundred and twenty steps down to the bottom. I've counted them by watching other people."
 },
 {
  "npc": "pimm",
  "after": "",
  "text": "My knees tell me that it's going to be dry tomorrow. We're in a desert, so they're usually right."
 },
 {
  "npc": "rasha",
  "after": "",
  "text": "Eat! Nobody ever got lost on a full stomach! ... That isn't true at all, but eat!"
 },
 {
  "npc": "rasha",
  "after": "",
  "text": "I've buried two husbands and one camel. I miss the camel on Tuesdays."
 },
 {
  "npc": "rasha",
  "after": "",
  "text": "The rule of the house: first you eat, then you sleep, then you lie to me about the price."
 },
 {
  "npc": "ashka",
  "after": "",
  "text": "Monday is yellow, Tuesday is red, Wednesday is blue. You can see from my elbows what week it is."
 },
 {
  "npc": "ashka",
  "after": "",
  "text": "Somebody asked me for a black that doesn't fade. I told him to try being a widow."
 },
 {
  "npc": "ashka",
  "after": "",
  "text": "I don't like pigeons. Write that down."
 },
 {
  "npc": "bebo",
  "after": "",
  "text": "They always find their way home. I can get lost between the bed and the door."
 },
 {
  "npc": "bebo",
  "after": "",
  "text": "Pigeon post is quicker than a horse, and it eats less. The horse is politer."
 },
 {
  "npc": "bebo",
  "after": "",
  "text": "This is Gerald. He's delivered four hundred letters. This is Kevin. He's delivered one. It was the wrong one."
 },
 {
  "npc": "hadi",
  "after": "",
  "text": "I've driven this road for thirty years. The cart knows the way. I only come along for the conversation."
 },
 {
  "npc": "hadi",
  "after": "",
  "text": "They built the city up there and the road down here. I'm not saying that it was a mistake. I'm saying that nobody asked a carter."
 },
 {
  "npc": "hadi",
  "after": "",
  "text": "There's a boy who drops date stones off the bridge. He's hit my hat eleven times. I'm quite proud of him."
 }
];
export const TALE_TOPICS = [
 {
  "npc": "vesper",
  "after": "sv_2",
  "ask": "There is another man in grey.",
  "text": "So I hear. He thanks them. I had not thought of that. I have been saying sorry for thirty years, and it never crossed my mind to say thank you.\nWe have never met. We both keep holding the door for whoever is behind us, I expect, and so neither of us has ever gone in."
 },
 {
  "npc": "aldreth",
  "after": "sv_8",
  "ask": "Do you know what the lanterns burn?",
  "text": "Oil. ... No. I have been Marshal for twenty years, and I have signed for a great many things, and none of them was ever oil.\nIf you are about to tell me something, Warden, tell me while I am sitting down."
 },
 {
  "npc": "vesper",
  "after": "sv_8",
  "ask": "Do you know what the lanterns burn?",
  "text": "Somebody. Yes. I felt it the first time I pinched one. It was like closing the eyes of a person who is very tired.\nThat is why I say sorry. My sister thinks that I am apologising to a lamp."
 },
 {
  "npc": "orvel",
  "after": "bb_4",
  "ask": "Who was the guest with the grey gloves?",
  "text": "A clever, sad young man who could not bear to see a question go unanswered. He answered two of them that night, one for each half of us.\nHe did not sink us, you know. He only told us the truth in two pieces, and we did the rest."
 },
 {
  "npc": "mara",
  "after": "wl_5",
  "ask": "So what did kill the thing in the Bonefield?",
  "text": "Nothing did! They took its night away, and it was starving, and then somebody came and sat with it in the dark until it slept. I had the right eyes and the wrong ending. It happens to the best of us."
 },
 {
  "npc": "quenn_home",
  "after": "ls_6",
  "ask": "What do you think of the First Lantern?",
  "text": "I polished it once, when I was eleven. I was told not to look into it, so I looked. There was a woman in there, asking whether it was morning.\nI told my master. He said, \"Sweep the floor, Alder.\" I ought to have made more of a fuss."
 },
 {
  "npc": "maren",
  "after": "ls_7",
  "ask": "Do we still need the names?",
  "text": "No, dear. They burn by themselves now. Pip has checked, twice, with his nose against the glass.\nBut we tell them all the same, every evening. Nobody ever got worse from being remembered."
 }
];
