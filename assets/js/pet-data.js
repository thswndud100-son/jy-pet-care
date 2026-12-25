/* The Pet Almanac — shared food & plant safety data (client-side only).
   Educational estimates; individual pets vary. Always confirm with your vet. */
(function () {
  var SAFE = 'safe', CAUTION = 'caution', TOXIC = 'toxic';

  window.PET_DATA = {
    updated: 'December 2026',
    poisonControl: {
      aspca: '(888) 426-4435',
      petPoison: '(855) 764-7661'
    },
    foods: [
      /* ---------------- Fruits & vegetables ---------------- */
      {
        id: 'blueberries', name: 'Blueberries', group: 'Fruits & vegetables',
        aliases: ['blueberry', 'berry'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Antioxidant-rich, low-calorie treat — safe in small portions.',
        detail: 'Fresh or plain frozen blueberries are fine. Halve them for dogs under 15 lb and give one at a time to fast eaters. Skip sweetened dried blueberries or canned berries in syrup.',
        link: 'can-dogs-eat-blueberries.html',
        portion: {
          dog: { perKg: 2, cap: 40, each: 1.5, unit: 'berries' },
          cat: { perKg: 1, cap: 6, each: 1.5, unit: 'berries' }
        }
      },
      {
        id: 'apples', name: 'Apples', group: 'Fruits & vegetables',
        aliases: ['apple', 'apple slices'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Safe flesh — always remove the seeds and core.',
        detail: 'Apple seeds and the core contain compounds that release cyanide when chewed, so slice the flesh only. A few thin pieces are plenty; too much fiber or sugar can upset the stomach.',
        link: null,
        portion: {
          dog: { perKg: 4, cap: 60, each: 12, unit: 'thin slices' },
          cat: { perKg: 2, cap: 12, each: 12, unit: 'thin slices' }
        }
      },
      {
        id: 'bananas', name: 'Bananas', group: 'Fruits & vegetables',
        aliases: ['banana'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Small amounts of ripe banana are fine — but they are high in sugar.',
        detail: 'Offer a few thin rounds. Skip the peel, which is hard to digest, and keep banana to an occasional treat, especially for pets with diabetes or weight issues.',
        link: null,
        portion: {
          dog: { perKg: 1.5, cap: 25, each: 5, unit: 'rounds' },
          cat: { perKg: 1, cap: 6, each: 5, unit: 'rounds' }
        }
      },
      {
        id: 'carrots', name: 'Carrots', group: 'Fruits & vegetables',
        aliases: ['carrot', 'baby carrot'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Crunchy, low-calorie and good for teeth in moderation.',
        detail: 'Serve raw sticks (cut small enough to avoid choking) or plain cooked carrot with no butter, salt or seasoning. Carrots are a filling swap for higher-calorie treats.',
        link: null,
        portion: {
          dog: { perKg: 5, cap: 60, each: 10, unit: 'baby carrots' },
          cat: { perKg: 2, cap: 12, each: 10, unit: 'baby carrots' }
        }
      },
      {
        id: 'strawberries', name: 'Strawberries', group: 'Fruits & vegetables',
        aliases: ['strawberry'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Safe and vitamin-rich — hulled and cut small.',
        detail: 'Wash well, remove the leafy top and slice small for little pets. Skip strawberries soaked in sugar or dipped in chocolate.',
        link: null,
        portion: {
          dog: { perKg: 2, cap: 40, each: 12, unit: 'berries' },
          cat: { perKg: 1, cap: 6, each: 12, unit: 'berries' }
        }
      },
      {
        id: 'watermelon', name: 'Watermelon', group: 'Fruits & vegetables',
        aliases: ['melon'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Seedless, rind-free flesh only — a hydrating summer treat.',
        detail: 'Remove all seeds and the rind; the rind can cause stomach upset or blockage and seeds can choke small pets. Cut into bite-size cubes.',
        link: null,
        portion: {
          dog: { perKg: 5, cap: 60, each: 15, unit: 'cubes' },
          cat: { perKg: 1.5, cap: 10, each: 15, unit: 'cubes' }
        }
      },
      {
        id: 'cucumber', name: 'Cucumber', group: 'Fruits & vegetables',
        aliases: ['cucumbers'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Fresh, plain cucumber is a hydrating low-calorie snack.',
        detail: 'Slice or cut sticks and serve raw. Do not use pickles or cucumbers dressed with salt, vinegar, onion or garlic.',
        link: null,
        portion: {
          dog: { perKg: 4, cap: 50, each: 8, unit: 'slices' },
          cat: { perKg: 2, cap: 10, each: 8, unit: 'slices' }
        }
      },
      {
        id: 'green-beans', name: 'Green beans', group: 'Fruits & vegetables',
        aliases: ['green bean', 'string beans', 'snap peas'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Plain green beans are safe — skip canned ones with salt or onion.',
        detail: 'Fresh, frozen (thawed) or steamed green beans without seasoning are a great low-calorie filler. Cut them small for small pets and keep portions modest.',
        link: null,
        portion: {
          dog: { perKg: 3, cap: 40, each: 6, unit: 'beans' },
          cat: { perKg: 1, cap: 6, each: 6, unit: 'beans' }
        }
      },
      {
        id: 'pumpkin', name: 'Pumpkin', group: 'Fruits & vegetables',
        aliases: ['canned pumpkin', 'pure pumpkin'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Plain canned pumpkin is gentle on digestion; pie filling is not.',
        detail: 'Use 100% pure pumpkin, not sweetened pumpkin pie mix (which often contains sugar and spices). It can help firm loose stools or ease mild constipation.',
        link: null,
        portion: {
          dog: { perKg: 4, cap: 45, each: 15, unit: 'tablespoons' },
          cat: { perKg: 2, cap: 15, each: 15, unit: 'tablespoons' }
        }
      },
      {
        id: 'sweet-potato', name: 'Sweet potato', group: 'Fruits & vegetables',
        aliases: ['sweet potatoes', 'yam'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Cooked and plain only — raw sweet potato is hard to digest.',
        detail: 'Steam or bake with no butter, salt, sugar or marshmallow. Cut into small cubes; the skin should come off for small pets.',
        link: null,
        portion: {
          dog: { perKg: 3, cap: 40, each: 12, unit: 'cubes' },
          cat: { perKg: 1, cap: 8, each: 12, unit: 'cubes' }
        }
      },
      {
        id: 'mango', name: 'Mango', group: 'Fruits & vegetables',
        aliases: ['mangoes'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Ripe, peeled mango in small amounts — no pit.',
        detail: 'Remove the skin and pit (the pit is a choking and blockage hazard) and give a few small cubes as an occasional treat.',
        link: null,
        portion: {
          dog: { perKg: 2, cap: 30, each: 10, unit: 'cubes' },
          cat: { perKg: 1, cap: 8, each: 10, unit: 'cubes' }
        }
      },
      {
        id: 'pineapple', name: 'Pineapple', group: 'Fruits & vegetables',
        aliases: [],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Fresh chunks are fine in small amounts.',
        detail: 'Use fresh or plain frozen pineapple without added sugar or syrup. The acid can upset a sensitive stomach, so keep it to a taste.',
        link: null,
        portion: {
          dog: { perKg: 2, cap: 30, each: 10, unit: 'chunks' },
          cat: { perKg: 1, cap: 8, each: 10, unit: 'chunks' }
        }
      },

      /* ---------------- Protein & grains ---------------- */
      {
        id: 'eggs', name: 'Eggs', group: 'Protein & grains',
        aliases: ['egg', 'cooked egg'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Fully cooked egg is a good protein treat — never raw.',
        detail: 'Scramble, boil or fry without oil, salt or seasoning. Raw egg white can interfere with biotin absorption and raw eggs carry a bacterial risk.',
        link: null,
        portion: {
          dog: { perKg: 2, cap: 50, each: 50, unit: 'eggs' },
          cat: { perKg: 2, cap: 25, each: 50, unit: 'eggs' }
        }
      },
      {
        id: 'chicken', name: 'Chicken', group: 'Protein & grains',
        aliases: ['cooked chicken', 'chicken breast'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Plain, boneless cooked chicken — no onion, garlic or seasoning.',
        detail: 'Boil or bake with nothing added, remove skin and bones, and shred. Never give cooked bones. Chicken is rich, so keep it to a small portion.',
        link: null,
        portion: {
          dog: { perKg: 5, cap: 60, each: 15, unit: 'bites' },
          cat: { perKg: 3, cap: 30, each: 15, unit: 'bites' }
        }
      },
      {
        id: 'salmon', name: 'Salmon', group: 'Protein & grains',
        aliases: ['cooked salmon'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Cooked, boneless, plain salmon is safe in small amounts.',
        detail: 'Raw salmon can carry parasites and a thiaminase enzyme that depletes vitamin B1 in cats, so cook it through. Remove all bones and give only a few flakes.',
        link: null,
        portion: {
          dog: { perKg: 3, cap: 40, each: 10, unit: 'flakes' },
          cat: { perKg: 2, cap: 20, each: 10, unit: 'flakes' }
        }
      },
      {
        id: 'rice', name: 'Rice', group: 'Protein & grains',
        aliases: ['white rice', 'cooked rice'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Plain cooked white rice is bland and easy to digest.',
        detail: 'Serve plain, with no butter, salt, broth or seasoning. Rice is a common part of a bland diet for an upset stomach — ask your vet about the full plan.',
        link: null,
        portion: {
          dog: { perKg: 5, cap: 60, each: 12, unit: 'tablespoons' },
          cat: { perKg: 3, cap: 30, each: 12, unit: 'tablespoons' }
        }
      },
      {
        id: 'oatmeal', name: 'Oatmeal', group: 'Protein & grains',
        aliases: ['oats', 'cooked oatmeal'],
        status: { dog: SAFE, cat: SAFE },
        summary: 'Plain cooked oats are fine — no sugar, milk or xylitol.',
        detail: 'Cook rolled oats in water and let them cool. Oats are high in fiber; a small spoonful is enough for most pets.',
        link: null,
        portion: {
          dog: { perKg: 3, cap: 40, each: 12, unit: 'tablespoons' },
          cat: { perKg: 1.5, cap: 10, each: 12, unit: 'tablespoons' }
        }
      },

      /* ---------------- Pantry & treats (caution) ---------------- */
      {
        id: 'peanut-butter', name: 'Peanut butter', group: 'Pantry & treats',
        aliases: ['peanutbutter', 'pb'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Only if the label has no xylitol — and just a teaspoon for dogs.',
        detail: 'Many "sugar-free" or "low-sugar" peanut butters contain xylitol, which is life-threatening to dogs. Check the ingredient list every time: if xylitol, birch sugar or E967 appears, keep it away. Peanut butter is also high in fat and calories.',
        link: null,
        limit: {
          dog: { perKg: 0.5, cap: 16, each: 5, unit: 'teaspoons' },
          cat: { perKg: 0, cap: 0, each: 5, unit: 'teaspoons' }
        },
        limitNote: 'Only xylitol-free peanut butter. A tiny lick is plenty for a cat — and best skipped if unsure.'
      },
      {
        id: 'cheese', name: 'Cheese', group: 'Pantry & treats',
        aliases: ['cheddar', 'mozzarella'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'A small piece is usually fine, but it is high in fat and salt.',
        detail: 'Most dogs tolerate a small cube. Many cats are lactose intolerant and can get diarrhea. Avoid moldy or blue cheese, which can contain harmful compounds.',
        link: null,
        limit: {
          dog: { perKg: 0.5, cap: 12, each: 4, unit: 'small cubes' },
          cat: { perKg: 0.3, cap: 5, each: 4, unit: 'small cubes' }
        }
      },
      {
        id: 'bread', name: 'Bread', group: 'Pantry & treats',
        aliases: ['toast', 'plain bread'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'A small piece of plain bread is usually okay; never raw yeast dough.',
        detail: 'Plain baked bread in small amounts rarely harms, but it offers little nutrition. Avoid raisin bread, seeded or heavily salted bread, and raw dough, which is an emergency.',
        link: null,
        limit: {
          dog: { perKg: 1, cap: 20, each: 10, unit: 'small pieces' },
          cat: { perKg: 0.5, cap: 8, each: 10, unit: 'small pieces' }
        }
      },
      {
        id: 'honey', name: 'Honey', group: 'Pantry & treats',
        aliases: [],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'A tiny taste is okay; sugar adds up quickly.',
        detail: 'Honey is pure sugar and can raise blood glucose. Skip it for pets with diabetes or weight issues, and never give honey to puppies under a year (botulism risk in young animals).',
        link: null,
        limit: {
          dog: { perKg: 0.25, cap: 7, each: 7, unit: 'teaspoons' },
          cat: { perKg: 0, cap: 0, each: 7, unit: 'teaspoons' }
        },
        limitNote: 'Cats have no need for honey; skip it.'
      },
      {
        id: 'milk', name: 'Milk', group: 'Pantry & treats',
        aliases: ['cow milk', 'dairy'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Many pets are lactose intolerant; water is the better drink.',
        detail: 'A small lick rarely harms, but milk often causes gas and diarrhea. Cats do not need cow milk — water is enough after weaning.',
        link: null,
        limit: null,
        limitNote: 'No set portion — a small lick at most, and skip it if it causes loose stools.'
      },
      {
        id: 'ice-cream', name: 'Ice cream', group: 'Pantry & treats',
        aliases: ['gelato'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Dairy, sugar, and sometimes xylitol or chocolate — best avoided.',
        detail: 'Most pets cannot digest dairy well, and sugar-free or chocolate-flavored ice creams can be toxic. A tiny lick of plain vanilla is unlikely to harm a dog, but it is not a treat to repeat.',
        link: null,
        limit: null,
        limitNote: 'Best skipped. Never give sugar-free or chocolate ice cream.'
      },
      {
        id: 'almonds', name: 'Almonds', group: 'Pantry & treats',
        aliases: ['almond', 'nuts'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Too hard and fatty — avoid whole almonds; choking and blockage risk.',
        detail: 'Almonds are not toxic like macadamias, but whole nuts can choke small pets or block the throat and gut, and their high fat can trigger pancreatitis.',
        link: null,
        limit: null,
        limitNote: 'No safe portion to recommend — skip whole almonds.'
      },
      {
        id: 'popcorn', name: 'Popcorn', group: 'Pantry & treats',
        aliases: [],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Plain, unsalted popcorn — a few kernels at most.',
        detail: 'Skip butter, salt, caramel and cheese coatings, and remove unpopped kernels, which can crack teeth or choke.',
        link: null,
        limit: null,
        limitNote: 'A few plain kernels are fine; no set portion.'
      },
      {
        id: 'cherries', name: 'Cherries', group: 'Fruits & vegetables',
        aliases: ['cherry'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'The flesh is fine in tiny amounts, but pits, stems and leaves contain cyanide.',
        detail: 'Always remove pits, stems and leaves. Because it is so easy for a pet to swallow a pit, many vets advise skipping cherries entirely.',
        link: null,
        limit: null,
        limitNote: 'No set portion — remove every pit, or skip cherries.'
      },
      {
        id: 'tomato', name: 'Tomato', group: 'Fruits & vegetables',
        aliases: ['tomatoes'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Ripe red flesh only in tiny amounts; stems and leaves contain tomatine.',
        detail: 'Ripe tomatoes are safe for most pets in small pieces, but green tomatoes, stems and leaves can cause stomach upset and cardiac signs. Skip tomato sauces and ketchup, which often contain onion and garlic.',
        link: null,
        limit: null,
        limitNote: 'A small piece of ripe red tomato at most; no stems or leaves.'
      },
      {
        id: 'avocado', name: 'Avocado', group: 'Fruits & vegetables',
        aliases: ['guacamole'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'The flesh is low-risk in tiny amounts, but the skin, pit and leaves are dangerous — and it is very fatty.',
        detail: 'Persin in the pit, skin and leaves can cause vomiting and diarrhea, and the pit can cause a blockage. Avocado is also very high in fat, so keep guacamole (which often has onion and garlic) away.',
        link: null,
        limit: null,
        limitNote: 'Best avoided. Never let a pet chew the pit, skin or leaves.'
      },
      {
        id: 'cooked-bones', name: 'Cooked bones', group: 'Pantry & treats',
        aliases: ['chicken bones', 'bones'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Cooked bones splinter — never give them.',
        detail: 'Cooked bones can splinter into sharp pieces that perforate the stomach or intestine. This is a common veterinary emergency; keep bones in the trash where pets cannot reach them.',
        link: null,
        limit: null,
        limitNote: 'No safe portion — never feed cooked bones.'
      },
      {
        id: 'mushrooms', name: 'Mushrooms', group: 'Pantry & treats',
        aliases: ['mushroom'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Wild mushrooms can be deadly; only a small piece of plain store-bought mushrooms.',
        detail: 'Never let pets eat mushrooms growing outdoors. If your pet ate a wild mushroom, call your vet or poison control immediately and save a sample for identification.',
        link: null,
        limit: null,
        limitNote: 'Wild mushrooms: treat as an emergency. Store-bought: a tiny piece only.'
      },

      /* ---------------- Toxic foods ---------------- */
      {
        id: 'grapes', name: 'Grapes & raisins', group: 'Toxic foods & sweets',
        aliases: ['grape', 'raisin', 'raisins', 'sultana', 'sultanas', 'currant', 'currants'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Kidney failure — even one grape or raisin can be dangerous.',
        detail: 'Grapes, raisins, currants and sultanas can cause sudden kidney injury in dogs, and the reaction is unpredictable: some dogs get sick from a single grape. Raisins are more concentrated than fresh grapes. Cats should be kept away as well — evidence in cats is limited, but the risk is not worth taking.',
        link: 'can-dogs-eat-grapes.html',
        anyDose: true,
        anyNote: 'Even one grape (about 5 g) or one raisin can cause kidney injury in a susceptible dog.'
      },
      {
        id: 'chocolate-milk', name: 'Milk chocolate', group: 'Toxic foods & sweets',
        aliases: ['chocolate', 'chocolate bar', 'candy'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Theobromine and caffeine — about 2.3 mg per gram of milk chocolate.',
        detail: 'Dogs and cats clear theobromine very slowly. Darker and more bitter chocolate has far more, so check the type and the weight eaten.',
        link: 'can-dogs-eat-chocolate.html',
        dose: { mode: 'mgkg', mgPerG: 2.3, mild: 20, severe: 40, critical: 60, pieceG: 8, pieceName: 'squares', amountUnit: 'g', amountHint: 'One standard square ≈ 8 g. A fun-size bar ≈ 15–20 g.' }
      },
      {
        id: 'chocolate-dark', name: 'Dark chocolate', group: 'Toxic foods & sweets',
        aliases: ['chocolate', 'semisweet chocolate', 'dark chocolate chips'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Roughly twice the theobromine of milk chocolate — about 5.5 mg per gram.',
        detail: 'Dark, semi-sweet and bitter-sweet chocolate are much more dangerous than milk chocolate. Even a few squares can be a problem for a small dog.',
        link: 'can-dogs-eat-chocolate.html',
        dose: { mode: 'mgkg', mgPerG: 5.5, mild: 20, severe: 40, critical: 60, pieceG: 8, pieceName: 'squares', amountUnit: 'g', amountHint: 'One standard square ≈ 8 g; 1/4 cup chips ≈ 45 g.' }
      },
      {
        id: 'chocolate-bakers', name: 'Baking chocolate', group: 'Toxic foods & sweets',
        aliases: ['chocolate', 'unsweetened chocolate', 'baker\u2019s chocolate'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Unsweetened baking chocolate is about 15.5 mg per gram — small amounts are emergencies.',
        detail: 'Baking chocolate is one of the most concentrated forms. A single 1-oz square can make a small dog severely ill.',
        link: 'can-dogs-eat-chocolate.html',
        dose: { mode: 'mgkg', mgPerG: 15.5, mild: 20, severe: 40, critical: 60, pieceG: 28, pieceName: '1-oz squares', amountUnit: 'g', amountHint: 'One baking square ≈ 28 g (1 oz).' }
      },
      {
        id: 'cocoa-powder', name: 'Cocoa powder', group: 'Toxic foods & sweets',
        aliases: ['chocolate', 'cocoa', 'cacao'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Unsweetened cocoa powder is about 28.5 mg of theobromine per gram — keep it away.',
        detail: 'A spoonful of cocoa powder can deliver as much theobromine as several squares of dark chocolate. Cocoa mulch in gardens is also dangerous.',
        link: 'can-dogs-eat-chocolate.html',
        dose: { mode: 'mgkg', mgPerG: 28.5, mild: 20, severe: 40, critical: 60, pieceG: 3, pieceName: 'teaspoons', amountUnit: 'g', amountHint: 'One teaspoon of cocoa powder ≈ 3 g.' }
      },
      {
        id: 'chocolate-white', name: 'White chocolate', group: 'Toxic foods & sweets',
        aliases: ['chocolate', 'white chocolate chips'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Very little theobromine, but lots of fat and sugar — still not a treat.',
        detail: 'White chocolate has only trace theobromine, so the main risks are an upset stomach, pancreatitis from fat, and sugar. Check the label for xylitol in sugar-free varieties, which is toxic.',
        link: 'can-dogs-eat-chocolate.html',
        limit: null,
        limitNote: 'No safe portion to recommend — small amounts cause stomach upset, large amounts are a vet call.'
      },
      {
        id: 'xylitol', name: 'Xylitol', group: 'Toxic foods & sweets',
        aliases: ['birch sugar', 'sugar-free', 'sugar alcohol', 'e967', 'sugar-free gum', 'gum', 'mints'],
        status: { dog: TOXIC, cat: CAUTION },
        summary: 'In dogs, a small amount can crash blood sugar within 30 minutes, and larger amounts can cause liver failure.',
        detail: 'Xylitol hides in sugar-free gum, mints, candies, some peanut butters, baked goods, toothpaste, mouthwash, vitamins and nasal sprays. On labels look for xylitol, birch sugar, birch bark extract or E967. Keep all of it out of reach.',
        link: null,
        dose: { mode: 'gkg', mild: 0.1, severe: 0.5, pieceG: 1, pieceName: 'pieces of gum', amountUnit: 'g', amountHint: 'Enter grams of xylitol, not grams of gum. One piece of gum or one mint can contain about 0.2–1 g; the estimate above assumes 1 g to be safe.' },
        catAnyNote: 'Xylitol poisoning has been reported in dogs, not cats. Still keep sugar-free products away from cats and call your vet if yours ate some.'
      },
      {
        id: 'onion', name: 'Onion', group: 'Toxic foods & sweets',
        aliases: ['onions', 'shallot', 'leek', 'chives', 'onion powder'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Onions, shallots, leeks and chives damage red blood cells — raw, cooked or powdered.',
        detail: 'Cooking does not destroy the toxin, and onion powder is more concentrated. Cats are more sensitive than dogs. Signs such as weakness, pale gums or dark urine can take 1–5 days to appear.',
        link: 'can-dogs-eat-onions-and-garlic.html',
        dose: {
          dog: { mode: 'gkg', mild: 15, severe: 30, pieceG: 10, pieceName: 'tbsp chopped', amountUnit: 'g', amountHint: 'Fresh onion only: 1 tbsp chopped ≈ 10 g. Powder, flakes and soup mix are far more concentrated, so do not use this estimate for them. Call your vet now.' },
          cat: { mode: 'gkg', mild: 5, severe: 15, pieceG: 10, pieceName: 'tbsp chopped', amountUnit: 'g', amountHint: 'Fresh onion only: 1 tbsp chopped ≈ 10 g. Powder, flakes and soup mix are far more concentrated, so do not use this estimate for them. Call your vet now.' }
        }
      },
      {
        id: 'garlic', name: 'Garlic', group: 'Toxic foods & sweets',
        aliases: ['garlic powder', 'clove'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Garlic is several times more potent than onion — small amounts add up.',
        detail: 'Raw, cooked, dried or powdered garlic all harm red blood cells. Repeated small amounts in homemade meals can cause anemia, so check treats and broths for garlic too.',
        link: 'can-dogs-eat-onions-and-garlic.html',
        dose: {
          dog: { mode: 'gkg', mild: 5, severe: 15, pieceG: 3, pieceName: 'cloves', amountUnit: 'g', amountHint: 'Fresh garlic: 1 clove ≈ 3 g. Garlic powder is far stronger: 1 tsp ≈ 8 cloves, so enter 24 g per teaspoon.' },
          cat: { mode: 'gkg', mild: 1, severe: 5, pieceG: 3, pieceName: 'cloves', amountUnit: 'g', amountHint: 'Fresh garlic: 1 clove ≈ 3 g. Garlic powder is far stronger: 1 tsp ≈ 8 cloves, so enter 24 g per teaspoon.' }
        }
      },
      {
        id: 'macadamia', name: 'Macadamia nuts', group: 'Toxic foods & sweets',
        aliases: ['macadamia', 'macadamia nut', 'nuts'],
        status: { dog: TOXIC, cat: CAUTION },
        summary: 'Toxic to dogs — weakness, tremors and fever can start within 12 hours.',
        detail: 'As little as a couple of nuts can make a dog unwell. Cats have not been well studied, so keep macadamias away from them too.',
        link: null,
        dose: { dog: { mode: 'gkg', mild: 2.2, severe: 10, pieceG: 2.5, pieceName: 'nuts', amountUnit: 'g', amountHint: 'One macadamia nut ≈ 2.5 g.' } },
        catAnyNote: 'Keep macadamias away from cats too — too little is known, and they are a choking hazard.'
      },
      {
        id: 'alcohol', name: 'Alcohol', group: 'Toxic foods & sweets',
        aliases: ['beer', 'wine', 'liquor', 'ethanol'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Even small amounts can cause dangerous drops in blood sugar, breathing and body temperature.',
        detail: 'Beer, wine, liquor, cocktails, raw yeast dough and fermented foods all contain alcohol. Dogs are especially sensitive; a few laps of a spilled drink can be serious for a small pet.',
        link: null,
        anyDose: true,
        anyNote: 'There is no safe amount — even a few laps of beer or wine can be dangerous for a small pet.'
      },
      {
        id: 'coffee', name: 'Coffee (brewed)', group: 'Toxic foods & sweets',
        aliases: ['caffeine', 'tea', 'energy drink', 'latte', 'espresso'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Caffeine causes racing heart, tremors and seizures — about 95 mg per cup.',
        detail: 'Tea, energy drinks, cola, caffeine pills and pre-workout powders are also dangerous. Darker roasts do not have less caffeine.',
        link: null,
        dose: { mode: 'mgkg', mgPerG: 0.4, mild: 14, severe: 23, critical: 40, pieceG: 240, pieceName: 'cups (240 ml)', amountUnit: 'g', amountHint: '1 cup (240 ml) brewed coffee ≈ 240 g and about 95 mg caffeine.' }
      },
      {
        id: 'coffee-grounds', name: 'Coffee grounds & beans', group: 'Toxic foods & sweets',
        aliases: ['caffeine', 'coffee', 'coffee beans', 'espresso pods'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Concentrated caffeine — used grounds, beans and pods are especially dangerous.',
        detail: 'Coffee grounds contain about 12 mg of caffeine per gram, far more than brewed coffee. Compost piles and espresso pods are common sources of poisoning.',
        link: null,
        dose: { mode: 'mgkg', mgPerG: 12, mild: 14, severe: 23, critical: 40, pieceG: 5, pieceName: 'teaspoons of grounds', amountUnit: 'g', amountHint: '1 teaspoon of coffee grounds ≈ 5 g.' }
      },
      {
        id: 'salt', name: 'Salt', group: 'Toxic foods & sweets',
        aliases: ['salty food', 'salt dough', 'seawater'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Salt poisoning can cause vomiting, tremors and seizures — salty snacks add up.',
        detail: 'Risky sources include salt dough ornaments, play dough, seawater, bouillon cubes, bacon, chips and large amounts of rock salt. Make sure fresh water is always available.',
        link: null,
        dose: { mode: 'gkg', mild: 1, severe: 3, pieceG: 6, pieceName: 'teaspoons', amountUnit: 'g', amountHint: '1 teaspoon of table salt ≈ 6 g.' }
      },
      {
        id: 'raw-dough', name: 'Raw yeast dough', group: 'Toxic foods & sweets',
        aliases: ['bread dough', 'yeast dough', 'raw bread'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Rising dough expands in the stomach and ferments into alcohol.',
        detail: 'Both the expanding mass and the alcohol produced by yeast can be life-threatening. This is an emergency even if your pet seems fine at first.',
        link: null,
        anyDose: true,
        anyNote: 'Any amount of raw yeast dough is an emergency — call your vet immediately.'
      },
      {
        id: 'nutmeg', name: 'Nutmeg', group: 'Toxic foods & sweets',
        aliases: [],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Nutmeg contains myristicin. A lick or a bite of a spiced cookie is unlikely to cause harm, but a large amount can be serious.',
        detail: 'Pumpkin spice mixes, eggnog and holiday baked goods are common sources. Keep spice jars closed and call your vet if your pet ate nutmeg.',
        link: null,
        anyDose: true,
        anyNote: 'No exact toxic dose is established. Large amounts can cause disorientation, a fast heart rate, belly pain and possibly seizures, so call your vet with the amount eaten.'
      },

      /* ---------------- Plants ---------------- */
      {
        id: 'lilies', name: 'Lilies', group: 'Plants',
        aliases: ['lily', 'easter lily', 'tiger lily', 'daylily', 'peace lily'],
        status: { dog: CAUTION, cat: TOXIC },
        summary: 'True lilies cause kidney failure in cats — even a pollen grain or vase water.',
        detail: 'Easter lily, tiger lily, daylily and Asiatic lilies are life-threatening to cats: every part, including pollen, leaves and the water in the vase. Dogs usually get only mild stomach upset. Peace lilies are a different plant — they cause mouth irritation, not kidney failure.',
        link: null,
        anyDose: true,
        catAnyNote: 'For cats, any exposure to a true lily is an emergency — call your vet immediately.',
        dogAnyNote: 'Dogs usually get only mouth irritation or stomach upset — call your vet if a lot was eaten.'
      },
      {
        id: 'sago-palm', name: 'Sago palm', group: 'Plants',
        aliases: ['cycad', 'sago'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Extremely toxic — the seeds are the worst part, and liver failure can follow.',
        detail: 'Every part of the sago palm is dangerous, with the seeds most toxic. Symptoms can be delayed for hours. Call your vet or poison control even if your pet seems fine.',
        link: null,
        anyDose: true,
        anyNote: 'Any exposure to a sago palm is an emergency — call your vet or poison control now.'
      },
      {
        id: 'tulips', name: 'Tulips', group: 'Plants',
        aliases: ['tulip', 'daffodil', 'narcissus'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'The bulbs are the most toxic — vomiting, drooling and more.',
        detail: 'Tulip and daffodil bulbs are especially dangerous and are often dug up in gardens. Keep pets away from cut arrangements and garden beds.',
        link: null,
        anyDose: true,
        anyNote: 'Eating the bulb (or a large amount of the plant) needs a vet call.'
      },
      {
        id: 'aloe', name: 'Aloe vera', group: 'Plants',
        aliases: ['aloe'],
        status: { dog: TOXIC, cat: TOXIC },
        summary: 'Compounds in the leaves can cause vomiting and red-colored urine.',
        detail: 'The latex compounds in the leaves irritate the digestive tract. Keep potted aloe out of reach; if your pet chewed a leaf, call your vet.',
        link: null,
        anyDose: true,
        anyNote: 'Chewing a leaf can cause vomiting and diarrhea — call your vet.'
      },
      {
        id: 'poinsettia', name: 'Poinsettia', group: 'Plants',
        aliases: ['christmas flower'],
        status: { dog: CAUTION, cat: CAUTION },
        summary: 'Mildly irritating — mostly drooling and stomach upset, not deadly.',
        detail: 'The milky sap irritates the mouth and stomach. Despite its reputation, poinsettia is far less dangerous than lilies. Keep it out of reach anyway.',
        link: null,
        limit: null,
        limitNote: 'No safe portion — keep the plant out of reach and call your vet if a lot was eaten.'
      }
    ]
  };
})();
