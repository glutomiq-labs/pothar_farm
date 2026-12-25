// Made by mkdata.py. Typical value v, range lo-hi, confidence c, source s.
var FARM_DATA={
"start": [
2027,
0
],
"num": {
"wage": {
"g": "General",
"n": "Hired labour",
"u": "Rs a day",
"lo": 300,
"v": 400,
"hi": 500,
"c": "High",
"s": "Assam minimum wage notice, June 2026: Rs 405.52"
},
"infl": {
"g": "General",
"n": "Yearly rise in all costs and prices",
"u": "%",
"lo": 3,
"v": 5,
"hi": 7,
"c": "Low",
"s": "Planning estimate"
},
"loan_rate": {
"g": "General",
"n": "Farm loan interest",
"u": "% a year",
"lo": 7,
"v": 10,
"hi": 13,
"c": "Low",
"s": "Planning estimate. Ask your bank"
},
"short_rate": {
"g": "General",
"n": "Interest when cash runs out (moneylender)",
"u": "% a month",
"lo": 2,
"v": 3,
"hi": 5,
"c": "Low",
"s": "Planning estimate"
},
"well": {
"g": "General",
"n": "Shallow tube well",
"u": "Rs",
"lo": 31000,
"v": 60000,
"hi": 104700,
"c": "Medium",
"s": "NABARD Darrang plan gives Rs 31,000 and, with a pump, Rs 1,04,700"
},
"bank": {
"g": "General",
"n": "Higher pond banks and net",
"u": "Rs a bigha",
"lo": 8000,
"v": 15000,
"hi": 25000,
"c": "Low",
"s": "Planning estimate"
},
"ins": {
"g": "General",
"n": "Cattle insurance",
"u": "% of price a year",
"lo": 3,
"v": 4.5,
"hi": 6,
"c": "Low",
"s": "Planning estimate. Pays 80% if a cow dies"
},
"vacc_cow": {
"g": "General",
"n": "Vaccines and regular vet visits",
"u": "Rs a cow a year",
"lo": 300,
"v": 800,
"hi": 1500,
"c": "Low",
"s": "Planning estimate"
},
"vacc_goat": {
"g": "General",
"n": "Goat vaccines and deworming",
"u": "Rs a doe a year",
"lo": 80,
"v": 150,
"hi": 300,
"c": "Low",
"s": "Planning estimate"
},
"sali.yield": {
"g": "Rice",
"n": "Sali paddy",
"u": "kg a bigha",
"lo": 300,
"v": 433,
"hi": 736,
"c": "High",
"s": "State average 2,160 kg clean rice per ha"
},
"boro.yield": {
"g": "Rice",
"n": "Boro paddy",
"u": "kg a bigha",
"lo": 450,
"v": 600,
"hi": 803,
"c": "Medium",
"s": "Official target 6 t per ha; typical is an estimate"
},
"paddy.trader": {
"g": "Rice",
"n": "Paddy price from a trader",
"u": "Rs a kg",
"lo": 19,
"v": 22,
"hi": 25,
"c": "Medium",
"s": "Discount from support price is an estimate"
},
"paddy.govt": {
"g": "Rice",
"n": "Government support price",
"u": "Rs a kg",
"lo": 24.41,
"v": 24.41,
"hi": 26.41,
"c": "High",
"s": "Rs 2,441 a quintal for 2026-27"
},
"sali.mat": {
"g": "Rice",
"n": "Sali seed, fertiliser, tractor",
"u": "Rs a bigha",
"lo": 2400,
"v": 3000,
"hi": 4500,
"c": "Medium",
"s": "Fits the official Rs 9,557 with labour"
},
"boro.mat": {
"g": "Rice",
"n": "Boro seed, fertiliser, water",
"u": "Rs a bigha",
"lo": 2600,
"v": 3200,
"hi": 5500,
"c": "Medium",
"s": "Near the official Rs 8,251 with labour"
},
"rice.lab": {
"g": "Rice",
"n": "Labour for one rice crop",
"u": "days a bigha",
"lo": 12,
"v": 16,
"hi": 20,
"c": "Medium",
"s": "Official norm 20 days; tractors cut this"
},
"lemon.setup": {
"g": "Lemon and fodder",
"n": "Planting Kaji Nemu, about 150 plants",
"u": "Rs a bigha",
"lo": 12800,
"v": 19800,
"hi": 24400,
"c": "High",
"s": "NABARD Darrang: Rs 19,794"
},
"lemon.yield": {
"g": "Lemon and fodder",
"n": "Lemons from a full-grown orchard",
"u": "kg a bigha a year",
"lo": 936,
"v": 1157,
"hi": 2500,
"c": "High",
"s": "State average 8,645 kg per ha"
},
"lemon.price": {
"g": "Lemon and fodder",
"n": "Lemon farm price",
"u": "Rs a kg",
"lo": 15,
"v": 30,
"hi": 60,
"c": "Low",
"s": "About Rs 26 in 2021 study; swings widely"
},
"lemon.mat": {
"g": "Lemon and fodder",
"n": "Lemon manure and sprays",
"u": "Rs a bigha a year",
"lo": 3500,
"v": 5100,
"hi": 6500,
"c": "Medium",
"s": "Nalbari study, brought to 2026"
},
"lemon.lab": {
"g": "Lemon and fodder",
"n": "Lemon labour",
"u": "days a bigha a year",
"lo": 9,
"v": 13,
"hi": 20,
"c": "Medium",
"s": "Nalbari study"
},
"napier.setup": {
"g": "Lemon and fodder",
"n": "Planting Napier",
"u": "Rs a bigha",
"lo": 4500,
"v": 6000,
"hi": 9000,
"c": "Low",
"s": "Planning estimate"
},
"napier.yield": {
"g": "Lemon and fodder",
"n": "Napier green fodder",
"u": "kg a bigha a year",
"lo": 8000,
"v": 12040,
"hi": 13378,
"c": "High",
"s": "AAU: 80-100 t per ha"
},
"napier.mat": {
"g": "Lemon and fodder",
"n": "Napier manure and fertiliser",
"u": "Rs a bigha a year",
"lo": 2000,
"v": 3000,
"hi": 5000,
"c": "Low",
"s": "Planning estimate"
},
"napier.lab": {
"g": "Lemon and fodder",
"n": "Napier labour",
"u": "days a bigha a year",
"lo": 10,
"v": 15,
"hi": 22,
"c": "Low",
"s": "Planning estimate"
},
"green.buy": {
"g": "Lemon and fodder",
"n": "Green fodder, buying",
"u": "Rs a kg",
"lo": 1.2,
"v": 2,
"hi": 3,
"c": "Low",
"s": "No Assam price found"
},
"green.sell": {
"g": "Lemon and fodder",
"n": "Green fodder, selling extra",
"u": "Rs a kg",
"lo": 0.8,
"v": 1.2,
"hi": 2,
"c": "Low",
"s": "Bareilly growers got Rs 1.20-1.40"
},
"milk.base": {
"g": "Milk and feed",
"n": "Co-operative milk price at 4% fat",
"u": "Rs a litre",
"lo": 38,
"v": 42,
"hi": 46,
"c": "Medium",
"s": "Purabi paid Rs 40 in March 2024"
},
"milk.fat": {
"g": "Milk and feed",
"n": "Extra for each 1% more fat",
"u": "Rs a litre",
"lo": 3,
"v": 5,
"hi": 7,
"c": "Low",
"s": "Planning estimate"
},
"milk.home": {
"g": "Milk and feed",
"n": "Extra when sold to homes",
"u": "Rs a litre",
"lo": 5,
"v": 10,
"hi": 18,
"c": "Low",
"s": "Planning estimate. Up to 20 litres a day"
},
"milk.sub": {
"g": "Milk and feed",
"n": "Government milk subsidy from April 2027",
"u": "Rs a litre",
"lo": 0,
"v": 7,
"hi": 7,
"c": "High",
"s": "Announced Dec 2026: Rs 5 now, Rs 7 later. Co-operative milk only"
},
"conc.price": {
"g": "Milk and feed",
"n": "Concentrate feed",
"u": "Rs a kg",
"lo": 24,
"v": 28,
"hi": 34,
"c": "Low",
"s": "Planning estimate"
},
"straw.price": {
"g": "Milk and feed",
"n": "Straw",
"u": "Rs a kg",
"lo": 4,
"v": 6,
"hi": 8,
"c": "Low",
"s": "Planning estimate"
},
"cow.shed": {
"g": "Milk and feed",
"n": "Cowshed and equipment",
"u": "Rs a cow",
"lo": 22000,
"v": 37000,
"hi": 50000,
"c": "Medium",
"s": "From the official two-cow unit cost"
},
"cow.lab": {
"g": "Milk and feed",
"n": "Labour for a dairy cow",
"u": "days a year",
"lo": 30,
"v": 45,
"hi": 70,
"c": "Low",
"s": "About an hour a day"
},
"lakhimi.price": {
"g": "Lakhimi, local cow",
"n": "Buying price",
"u": "Rs",
"lo": 12000,
"v": 20000,
"hi": 30000,
"c": "Low",
"s": "Market range; ask two local sellers"
},
"lakhimi.milk": {
"g": "Lakhimi, local cow",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 1,
"v": 1.5,
"hi": 2.5,
"c": "High",
"s": "ICAR breed record: 359 kg in 242 days, 445 days between calves"
},
"lakhimi.c0": {
"g": "Lakhimi, local cow",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 0,
"hi": 1.5,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"lakhimi.green": {
"g": "Lakhimi, local cow",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 3,
"hi": 13,
"c": "Medium",
"s": "Feeding guide"
},
"lakhimi.straw": {
"g": "Lakhimi, local cow",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 1.5,
"hi": 3.5,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"lakhimi.vet": {
"g": "Lakhimi, local cow",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 800,
"hi": 1600,
"c": "Low",
"s": "Planning estimate"
},
"lakhimi.death": {
"g": "Lakhimi, local cow",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 1.5,
"hi": 4.5,
"c": "Low",
"s": "Planning estimate"
},
"lakhimi.calf": {
"g": "Lakhimi, local cow",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 3000,
"hi": 6000,
"c": "Low",
"s": "Planning estimate"
},
"jersey.price": {
"g": "Jersey cross",
"n": "Buying price",
"u": "Rs",
"lo": 40000,
"v": 65000,
"hi": 90000,
"c": "Medium",
"s": "Market range; ask two local sellers"
},
"jersey.milk": {
"g": "Jersey cross",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 5,
"v": 7,
"hi": 9,
"c": "High",
"s": "Assam field records: peak 8.8 litres, 394 days between calves; North-East average 7.0"
},
"jersey.c0": {
"g": "Jersey cross",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 1.5,
"hi": 3.0,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"jersey.green": {
"g": "Jersey cross",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 25,
"hi": 35,
"c": "Medium",
"s": "Feeding guide"
},
"jersey.straw": {
"g": "Jersey cross",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 4,
"hi": 6,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"jersey.vet": {
"g": "Jersey cross",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 4000,
"hi": 8000,
"c": "Low",
"s": "Planning estimate"
},
"jersey.death": {
"g": "Jersey cross",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 3,
"hi": 9,
"c": "Low",
"s": "Planning estimate"
},
"jersey.calf": {
"g": "Jersey cross",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 8000,
"hi": 16000,
"c": "Low",
"s": "Planning estimate"
},
"hf.price": {
"g": "Holstein (HF) cross",
"n": "Buying price",
"u": "Rs",
"lo": 55000,
"v": 85000,
"hi": 120000,
"c": "Medium",
"s": "Market range; ask two local sellers"
},
"hf.milk": {
"g": "Holstein (HF) cross",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 7,
"v": 9,
"hi": 13,
"c": "High",
"s": "Assam field records: peak 11.0 litres, 422 days between calves"
},
"hf.c0": {
"g": "Holstein (HF) cross",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 1.8,
"hi": 3.3,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"hf.green": {
"g": "Holstein (HF) cross",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 28,
"hi": 38,
"c": "Medium",
"s": "Feeding guide"
},
"hf.straw": {
"g": "Holstein (HF) cross",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 4,
"hi": 6,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"hf.vet": {
"g": "Holstein (HF) cross",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 6500,
"hi": 13000,
"c": "Low",
"s": "Planning estimate"
},
"hf.death": {
"g": "Holstein (HF) cross",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 4.5,
"hi": 13.5,
"c": "Low",
"s": "Planning estimate"
},
"hf.calf": {
"g": "Holstein (HF) cross",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 9000,
"hi": 18000,
"c": "Low",
"s": "Planning estimate"
},
"sahiwal.price": {
"g": "Sahiwal",
"n": "Buying price",
"u": "Rs",
"lo": 50000,
"v": 95000,
"hi": 160000,
"c": "Low",
"s": "Market range; ask two local sellers"
},
"sahiwal.milk": {
"g": "Sahiwal",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 4,
"v": 5.5,
"hi": 7.5,
"c": "Medium",
"s": "National breed data: 7.3 litres on farms, less in villages"
},
"sahiwal.c0": {
"g": "Sahiwal",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 1.2,
"hi": 2.7,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"sahiwal.green": {
"g": "Sahiwal",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 22,
"hi": 32,
"c": "Medium",
"s": "Feeding guide"
},
"sahiwal.straw": {
"g": "Sahiwal",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 4,
"hi": 6,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"sahiwal.vet": {
"g": "Sahiwal",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 3000,
"hi": 6000,
"c": "Low",
"s": "Planning estimate"
},
"sahiwal.death": {
"g": "Sahiwal",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 2.5,
"hi": 7.5,
"c": "Low",
"s": "Planning estimate"
},
"sahiwal.calf": {
"g": "Sahiwal",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 12000,
"hi": 24000,
"c": "Low",
"s": "Planning estimate"
},
"gir.price": {
"g": "Gir",
"n": "Buying price",
"u": "Rs",
"lo": 40000,
"v": 95000,
"hi": 160000,
"c": "Low",
"s": "Market range; ask two local sellers"
},
"gir.milk": {
"g": "Gir",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 3,
"v": 4.5,
"hi": 7,
"c": "Low",
"s": "Village yield 900 kg, farm yield 1,600 kg a lactation"
},
"gir.c0": {
"g": "Gir",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 1.2,
"hi": 2.7,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"gir.green": {
"g": "Gir",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 22,
"hi": 32,
"c": "Medium",
"s": "Feeding guide"
},
"gir.straw": {
"g": "Gir",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 4,
"hi": 6,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"gir.vet": {
"g": "Gir",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 3000,
"hi": 6000,
"c": "Low",
"s": "Planning estimate"
},
"gir.death": {
"g": "Gir",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 2.5,
"hi": 7.5,
"c": "Low",
"s": "Planning estimate"
},
"gir.calf": {
"g": "Gir",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 12000,
"hi": 24000,
"c": "Low",
"s": "Planning estimate"
},
"murrah.price": {
"g": "Murrah buffalo",
"n": "Buying price",
"u": "Rs",
"lo": 70000,
"v": 95000,
"hi": 130000,
"c": "Medium",
"s": "Market range; ask two local sellers"
},
"murrah.milk": {
"g": "Murrah buffalo",
"n": "Milk on a milking day, average",
"u": "litres",
"lo": 4.5,
"v": 5.9,
"hi": 8,
"c": "Medium",
"s": "National breed data: 5.85 litres, 299 days in milk"
},
"murrah.c0": {
"g": "Murrah buffalo",
"n": "Concentrate before adding 0.4 kg per litre",
"u": "kg a day",
"lo": 0,
"v": 1.8,
"hi": 3.3,
"c": "Medium",
"s": "Assam farmers give crossbreds 3-7 kg"
},
"murrah.green": {
"g": "Murrah buffalo",
"n": "Green fodder",
"u": "kg a day",
"lo": 0,
"v": 28,
"hi": 38,
"c": "Medium",
"s": "Feeding guide"
},
"murrah.straw": {
"g": "Murrah buffalo",
"n": "Straw",
"u": "kg a day",
"lo": 0,
"v": 5,
"hi": 7,
"c": "High",
"s": "Assam farmers give 2-5 kg"
},
"murrah.vet": {
"g": "Murrah buffalo",
"n": "Medicine and breeding",
"u": "Rs a year",
"lo": 0,
"v": 3500,
"hi": 7000,
"c": "Low",
"s": "Planning estimate"
},
"murrah.death": {
"g": "Murrah buffalo",
"n": "Chance of dying",
"u": "% a year",
"lo": 0,
"v": 3,
"hi": 9,
"c": "Low",
"s": "Planning estimate"
},
"murrah.calf": {
"g": "Murrah buffalo",
"n": "Calf sold at 3 months",
"u": "Rs",
"lo": 0,
"v": 9000,
"hi": 18000,
"c": "Low",
"s": "Planning estimate"
},
"goat.kg": {
"g": "Goats",
"n": "Live goat price",
"u": "Rs a kg",
"lo": 300,
"v": 350,
"hi": 420,
"c": "Medium",
"s": "Mutton about Rs 780 retail, half of live weight is meat"
},
"goat.shed": {
"g": "Goats",
"n": "Raised shed and share of buck",
"u": "Rs a doe",
"lo": 2500,
"v": 4600,
"hi": 6500,
"c": "Medium",
"s": "From official 10+1 unit costs"
},
"goat.lab": {
"g": "Goats",
"n": "Labour",
"u": "days a doe a year",
"lo": 5,
"v": 9,
"hi": 14,
"c": "Low",
"s": "About 2 hours a day for 10 does"
},
"hill.price": {
"g": "Assam Hill goat",
"n": "Breeding doe",
"u": "Rs",
"lo": 4000,
"v": 5000,
"hi": 7000,
"c": "Medium",
"s": "From official 10+1 unit costs"
},
"hill.wt": {
"g": "Assam Hill goat",
"n": "Weight when sold at 12 months",
"u": "kg",
"lo": 10,
"v": 13.5,
"hi": 16,
"c": "High",
"s": "Assam breeding policy and field study"
},
"hill.litter": {
"g": "Assam Hill goat",
"n": "Kids per birth",
"u": "kids",
"lo": 1.4364999999999999,
"v": 1.69,
"hi": 1.9434999999999998,
"c": "High",
"s": "Assam breeding policy and field study"
},
"hill.births": {
"g": "Assam Hill goat",
"n": "Births a year",
"u": "births",
"lo": 1.2495,
"v": 1.47,
"hi": 1.617,
"c": "High",
"s": "Assam breeding policy and field study"
},
"hill.mort": {
"g": "Assam Hill goat",
"n": "Kids that die",
"u": "%",
"lo": 5,
"v": 15,
"hi": 35,
"c": "Medium",
"s": "State plan uses 10%; Indian flocks lose 10-30%"
},
"hill.feed": {
"g": "Assam Hill goat",
"n": "Bought feed for doe and kids",
"u": "Rs a year",
"lo": 1800.0,
"v": 4500,
"hi": 6300.0,
"c": "Medium",
"s": "From official running cost"
},
"beetal.price": {
"g": "Beetal cross",
"n": "Breeding doe",
"u": "Rs",
"lo": 7000,
"v": 9500,
"hi": 13000,
"c": "Medium",
"s": "From official 10+1 unit costs"
},
"beetal.wt": {
"g": "Beetal cross",
"n": "Weight when sold at 12 months",
"u": "kg",
"lo": 16,
"v": 20,
"hi": 26,
"c": "Medium",
"s": "Crossing trials in Assam; weight is an estimate"
},
"beetal.litter": {
"g": "Beetal cross",
"n": "Kids per birth",
"u": "kids",
"lo": 1.2325,
"v": 1.45,
"hi": 1.6674999999999998,
"c": "Medium",
"s": "Crossing trials in Assam; weight is an estimate"
},
"beetal.births": {
"g": "Beetal cross",
"n": "Births a year",
"u": "births",
"lo": 1.0625,
"v": 1.25,
"hi": 1.375,
"c": "Medium",
"s": "Crossing trials in Assam; weight is an estimate"
},
"beetal.mort": {
"g": "Beetal cross",
"n": "Kids that die",
"u": "%",
"lo": 5,
"v": 18,
"hi": 35,
"c": "Medium",
"s": "State plan uses 10%; Indian flocks lose 10-30%"
},
"beetal.feed": {
"g": "Beetal cross",
"n": "Bought feed for doe and kids",
"u": "Rs a year",
"lo": 2480.0,
"v": 6200,
"hi": 8680.0,
"c": "Medium",
"s": "From official running cost"
},
"sirohi.price": {
"g": "Sirohi",
"n": "Breeding doe",
"u": "Rs",
"lo": 8000,
"v": 11000,
"hi": 15000,
"c": "Medium",
"s": "From official 10+1 unit costs"
},
"sirohi.wt": {
"g": "Sirohi",
"n": "Weight when sold at 12 months",
"u": "kg",
"lo": 17,
"v": 21.3,
"hi": 26,
"c": "Medium",
"s": "FAO breed record: 21.3 kg at 12 months, 8.5% twins"
},
"sirohi.litter": {
"g": "Sirohi",
"n": "Kids per birth",
"u": "kids",
"lo": 0.935,
"v": 1.1,
"hi": 1.265,
"c": "Medium",
"s": "FAO breed record: 21.3 kg at 12 months, 8.5% twins"
},
"sirohi.births": {
"g": "Sirohi",
"n": "Births a year",
"u": "births",
"lo": 0.935,
"v": 1.1,
"hi": 1.2100000000000002,
"c": "Medium",
"s": "FAO breed record: 21.3 kg at 12 months, 8.5% twins"
},
"sirohi.mort": {
"g": "Sirohi",
"n": "Kids that die",
"u": "%",
"lo": 5,
"v": 18,
"hi": 35,
"c": "Medium",
"s": "State plan uses 10%; Indian flocks lose 10-30%"
},
"sirohi.feed": {
"g": "Sirohi",
"n": "Bought feed for doe and kids",
"u": "Rs a year",
"lo": 2600.0,
"v": 6500,
"hi": 9100.0,
"c": "Medium",
"s": "From official running cost"
},
"pond.dig": {
"g": "Fish",
"n": "Digging a pond, about 1 m deep",
"u": "Rs a bigha",
"lo": 60000,
"v": 110000,
"hi": 174000,
"c": "Medium",
"s": "Worked out from official packages"
},
"pond.lime": {
"g": "Fish",
"n": "Lime, manure and netting",
"u": "Rs a bigha a year",
"lo": 2000,
"v": 3500,
"hi": 5000,
"c": "Medium",
"s": "AAU input list"
},
"pond.lab": {
"g": "Fish",
"n": "Labour",
"u": "days a bigha a year",
"lo": 25,
"v": 40,
"hi": 100,
"c": "Medium",
"s": "AAU input list; typical is an estimate"
},
"carp.yield": {
"g": "Fish",
"n": "Carp harvest with all three water levels used",
"u": "kg a bigha a year",
"lo": 300,
"v": 550,
"hi": 700,
"c": "High",
"s": "AAU composite culture: 500-700 kg"
},
"carp.feed": {
"g": "Fish",
"n": "Carp feed",
"u": "Rs for each kg grown",
"lo": 28,
"v": 45,
"hi": 95,
"c": "Medium",
"s": "Near the official Rs 46,400 a bigha in all; JICA found up to Rs 95"
},
"carp.seedn": {
"g": "Fish",
"n": "Fingerlings stocked",
"u": "a bigha",
"lo": 800,
"v": 1000,
"hi": 1200,
"c": "High",
"s": "AAU composite culture: 800-1,200"
},
"rohu.price": {
"g": "Rohu (Rou)",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 130,
"v": 155,
"hi": 200,
"c": "High",
"s": "Assam market list Dec 2026 and JICA 2025 retail prices, less trader margin"
},
"rohu.seed": {
"g": "Rohu (Rou)",
"n": "Fingerling",
"u": "Rs each",
"lo": 3.5,
"v": 7,
"hi": 14,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"catla.price": {
"g": "Catla (Bahu)",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 140,
"v": 165,
"hi": 220,
"c": "High",
"s": "Assam market list Dec 2026 and JICA 2025 retail prices, less trader margin"
},
"catla.seed": {
"g": "Catla (Bahu)",
"n": "Fingerling",
"u": "Rs each",
"lo": 3.5,
"v": 7,
"hi": 14,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"mrigal.price": {
"g": "Mrigal (Mirika)",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 110,
"v": 135,
"hi": 170,
"c": "Low",
"s": "Estimated from the rohu price"
},
"mrigal.seed": {
"g": "Mrigal (Mirika)",
"n": "Fingerling",
"u": "Rs each",
"lo": 3.0,
"v": 6,
"hi": 12,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"silver.price": {
"g": "Silver carp",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 80,
"v": 105,
"hi": 140,
"c": "Low",
"s": "Estimated from the rohu price"
},
"silver.seed": {
"g": "Silver carp",
"n": "Fingerling",
"u": "Rs each",
"lo": 2.5,
"v": 5,
"hi": 10,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"grass.price": {
"g": "Grass carp",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 110,
"v": 140,
"hi": 180,
"c": "Low",
"s": "Estimated from the rohu price"
},
"grass.seed": {
"g": "Grass carp",
"n": "Fingerling",
"u": "Rs each",
"lo": 3.5,
"v": 7,
"hi": 14,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"common.price": {
"g": "Common carp",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 100,
"v": 135,
"hi": 170,
"c": "Low",
"s": "Estimated from the rohu price"
},
"common.seed": {
"g": "Common carp",
"n": "Fingerling",
"u": "Rs each",
"lo": 3.0,
"v": 6,
"hi": 12,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"pabda.price": {
"g": "Pabda",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 300,
"v": 350,
"hi": 500,
"c": "Medium",
"s": "ICAR Tripura trials; Rs 300-400 a kg"
},
"pabda.seed": {
"g": "Pabda",
"n": "Fingerling",
"u": "Rs each",
"lo": 2.0,
"v": 4,
"hi": 8,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"pangas.price": {
"g": "Pangas",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 85,
"v": 115,
"hi": 150,
"c": "Medium",
"s": "NABARD model 18 t a ha; AAU farm price Rs 150 in tanks"
},
"pangas.seed": {
"g": "Pangas",
"n": "Fingerling",
"u": "Rs each",
"lo": 2.5,
"v": 5,
"hi": 10,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"pangas.yield": {
"g": "Pangas",
"n": "Harvest",
"u": "kg a bigha a year",
"lo": 900,
"v": 1500,
"hi": 2400,
"c": "Medium",
"s": "NABARD model, reduced for small farms"
},
"pangas.feed": {
"g": "Pangas",
"n": "Feed",
"u": "Rs for each kg grown",
"lo": 60,
"v": 78,
"hi": 95,
"c": "Low",
"s": "Feed use × pellet price"
},
"pangas.seedn": {
"g": "Pangas",
"n": "Fingerlings stocked",
"u": "a bigha",
"lo": 2000,
"v": 2700,
"hi": 3500,
"c": "Medium",
"s": "Planning estimate"
},
"magur.price": {
"g": "Magur (local)",
"n": "Pond-side price",
"u": "Rs a kg",
"lo": 300,
"v": 400,
"hi": 600,
"c": "Low",
"s": "Planning estimate; seed hatcheries in Nalbari"
},
"magur.seed": {
"g": "Magur (local)",
"n": "Fingerling",
"u": "Rs each",
"lo": 2.5,
"v": 5,
"hi": 10,
"c": "Medium",
"s": "JICA 2025: Rs 300-400 a kg for carp seed"
},
"magur.yield": {
"g": "Magur (local)",
"n": "Harvest",
"u": "kg a bigha a year",
"lo": 100,
"v": 200,
"hi": 400,
"c": "Medium",
"s": "Planning estimate"
},
"magur.feed": {
"g": "Magur (local)",
"n": "Feed",
"u": "Rs for each kg grown",
"lo": 80,
"v": 110,
"hi": 150,
"c": "Low",
"s": "Feed use × pellet price"
},
"magur.seedn": {
"g": "Magur (local)",
"n": "Fingerlings stocked",
"u": "a bigha",
"lo": 2500,
"v": 3500,
"hi": 5000,
"c": "Medium",
"s": "Planning estimate"
},
"cap.green": {
"g": "Market limits",
"n": "Green fodder you can buy nearby",
"u": "kg a month",
"lo": 1500,
"v": 3000,
"hi": 6000,
"c": "Low",
"s": "Planning estimate. Beyond this the price climbs"
},
"cap.milk": {
"g": "Market limits",
"n": "Milk the co-operative takes at full price",
"u": "litres a day",
"lo": 40,
"v": 80,
"hi": 150,
"c": "Low",
"s": "Planning estimate"
},
"cap.fish": {
"g": "Market limits",
"n": "Fish you can sell at full price",
"u": "kg a month",
"lo": 250,
"v": 500,
"hi": 1000,
"c": "Low",
"s": "Planning estimate. Beyond this the price falls"
},
"cap.lemon": {
"g": "Market limits",
"n": "Lemons you can sell at full price",
"u": "kg a month",
"lo": 400,
"v": 800,
"hi": 2000,
"c": "Low",
"s": "Planning estimate"
},
"cap.goat": {
"g": "Market limits",
"n": "Goats you can sell at full price",
"u": "kg a month",
"lo": 80,
"v": 150,
"hi": 300,
"c": "Low",
"s": "Planning estimate"
},
"cap.pig": {
"g": "Market limits",
"n": "Pigs you can sell at full price",
"u": "kg a month",
"lo": 150,
"v": 300,
"hi": 600,
"c": "Low",
"s": "Planning estimate"
},
"cap.meat": {
"g": "Market limits",
"n": "Poultry you can sell at full price",
"u": "kg a month",
"lo": 200,
"v": 400,
"hi": 900,
"c": "Low",
"s": "Planning estimate"
},
"cap.egg": {
"g": "Market limits",
"n": "Eggs you can sell at full price",
"u": "a month",
"lo": 800,
"v": 1500,
"hi": 4000,
"c": "Low",
"s": "Planning estimate"
},
"r.dry": {
"g": "Risks",
"n": "Chance of a very dry winter",
"u": "% a year",
"lo": 10,
"v": 20,
"hi": 35,
"c": "Low",
"s": "Planning estimate"
},
"r.fish": {
"g": "Risks",
"n": "Chance of winter fish disease",
"u": "% a year",
"lo": 8,
"v": 15,
"hi": 30,
"c": "Medium",
"s": "Red spot disease (EUS) is the most common in Assam ponds, mainly in winter; the chance is an estimate"
},
"r.goat": {
"g": "Risks",
"n": "Chance of goat plague or pox without vaccine",
"u": "% a year",
"lo": 5,
"v": 10,
"hi": 20,
"c": "Low",
"s": "PPR kills about 25% of a flock; the chance is an estimate"
},
"r.asf": {
"g": "Risks",
"n": "Chance of swine fever on your farm",
"u": "% a year",
"lo": 1,
"v": 4,
"hi": 12,
"c": "Low",
"s": "582 outbreak centres in Assam since 2020; the chance per farm is an estimate"
},
"r.bird": {
"g": "Risks",
"n": "Chance of a poultry disease outbreak",
"u": "% a year",
"lo": 5,
"v": 12,
"hi": 25,
"c": "Low",
"s": "Planning estimate"
},
"repair": {
"g": "Risks",
"n": "Pond bank repair after a bad flood",
"u": "Rs a bigha",
"lo": 4000,
"v": 8000,
"hi": 15000,
"c": "Medium",
"s": "Assam study: about Rs 20,900 an acre after the 2017 flood"
},
"care": {
"g": "Risks",
"n": "Pond care: monthly lime and checks",
"u": "Rs a bigha a year",
"lo": 600,
"v": 1200,
"hi": 2500,
"c": "Low",
"s": "Planning estimate"
},
"bio": {
"g": "Risks",
"n": "Clean pig shed: footbath, fence, no swill",
"u": "Rs a pig a year",
"lo": 150,
"v": 300,
"hi": 800,
"c": "Low",
"s": "Planning estimate"
},
"heifer": {
"g": "Risks",
"n": "Raising a calf to first milk",
"u": "Rs a month",
"lo": 600,
"v": 1000,
"hi": 1600,
"c": "Low",
"s": "Planning estimate, about 28 months"
},
"hamp.price": {
"g": "Hampshire cross pig",
"n": "Young animal",
"u": "Rs each",
"lo": 3500,
"v": 4500,
"hi": 6500,
"c": "Low",
"s": "Planning estimate; ask two sellers"
},
"hamp.wt": {
"g": "Hampshire cross pig",
"n": "Weight when sold",
"u": "kg",
"lo": 65,
"v": 77,
"hi": 90,
"c": "High",
"s": "North-East crossbred trials: 77.5-90.7 kg at 10 months, 4.3 kg feed for each kg gained"
},
"hamp.kg": {
"g": "Hampshire cross pig",
"n": "Live price",
"u": "Rs a kg",
"lo": 165,
"v": 195,
"hi": 230,
"c": "Low",
"s": "Below the Dec 2026 retail price, less trader and butcher margin"
},
"hamp.feed": {
"g": "Hampshire cross pig",
"n": "Feed until sold",
"u": "Rs each",
"lo": 5200,
"v": 6900,
"hi": 8800,
"c": "Medium",
"s": "Feed needed for each kg of weight gain, at local feed prices"
},
"hamp.mort": {
"g": "Hampshire cross pig",
"n": "Die before sale",
"u": "%",
"lo": 4,
"v": 8,
"hi": 15,
"c": "Medium",
"s": "North-East crossbred trials: 77.5-90.7 kg at 10 months, 4.3 kg feed for each kg gained"
},
"hamp.shed": {
"g": "Hampshire cross pig",
"n": "Shed",
"u": "Rs each",
"lo": 2500,
"v": 4500,
"hi": 8000,
"c": "Low",
"s": "Planning estimate"
},
"hamp.lab": {
"g": "Hampshire cross pig",
"n": "Labour",
"u": "days each a year",
"lo": 3.5999999999999996,
"v": 6,
"hi": 9.600000000000001,
"c": "Low",
"s": "Planning estimate"
},
"hamp.vet": {
"g": "Hampshire cross pig",
"n": "Medicine and litter",
"u": "Rs each",
"lo": 225.0,
"v": 450,
"hi": 900,
"c": "Low",
"s": "Planning estimate"
},
"doom.price": {
"g": "Doom, local pig",
"n": "Young animal",
"u": "Rs each",
"lo": 1800,
"v": 2500,
"hi": 3500,
"c": "Low",
"s": "Planning estimate; ask two sellers"
},
"doom.wt": {
"g": "Doom, local pig",
"n": "Weight when sold",
"u": "kg",
"lo": 33,
"v": 38,
"hi": 45,
"c": "High",
"s": "Assam field data: 38.5 kg at 8 months"
},
"doom.kg": {
"g": "Doom, local pig",
"n": "Live price",
"u": "Rs a kg",
"lo": 190,
"v": 220,
"hi": 260,
"c": "Low",
"s": "Below the Dec 2026 retail price, less trader and butcher margin"
},
"doom.feed": {
"g": "Doom, local pig",
"n": "Feed until sold",
"u": "Rs each",
"lo": 1500,
"v": 2600,
"hi": 3800,
"c": "Medium",
"s": "Feed needed for each kg of weight gain, at local feed prices"
},
"doom.mort": {
"g": "Doom, local pig",
"n": "Die before sale",
"u": "%",
"lo": 5,
"v": 9,
"hi": 16,
"c": "Medium",
"s": "Assam field data: 38.5 kg at 8 months"
},
"doom.shed": {
"g": "Doom, local pig",
"n": "Shed",
"u": "Rs each",
"lo": 1200,
"v": 2200,
"hi": 4500,
"c": "Low",
"s": "Planning estimate"
},
"doom.lab": {
"g": "Doom, local pig",
"n": "Labour",
"u": "days each a year",
"lo": 3.0,
"v": 5,
"hi": 8.0,
"c": "Low",
"s": "Planning estimate"
},
"doom.vet": {
"g": "Doom, local pig",
"n": "Medicine and litter",
"u": "Rs each",
"lo": 100.0,
"v": 200,
"hi": 400,
"c": "Low",
"s": "Planning estimate"
},
"broiler.price": {
"g": "Broiler chicken",
"n": "Young animal",
"u": "Rs each",
"lo": 32,
"v": 45,
"hi": 60,
"c": "Low",
"s": "Planning estimate; ask two sellers"
},
"broiler.wt": {
"g": "Broiler chicken",
"n": "Weight when sold",
"u": "kg",
"lo": 1.9,
"v": 2.2,
"hi": 2.5,
"c": "High",
"s": "Assam trial 2022: Rs 114.70 to grow each kg; rural farms lose up to 17%"
},
"broiler.kg": {
"g": "Broiler chicken",
"n": "Live price",
"u": "Rs a kg",
"lo": 105,
"v": 130,
"hi": 155,
"c": "Medium",
"s": "Below the Dec 2026 retail price, less trader and butcher margin"
},
"broiler.feed": {
"g": "Broiler chicken",
"n": "Feed until sold",
"u": "Rs each",
"lo": 155,
"v": 175,
"hi": 205,
"c": "Medium",
"s": "Feed needed for each kg of weight gain, at local feed prices"
},
"broiler.mort": {
"g": "Broiler chicken",
"n": "Die before sale",
"u": "%",
"lo": 3,
"v": 8,
"hi": 17,
"c": "Medium",
"s": "Assam trial 2022: Rs 114.70 to grow each kg; rural farms lose up to 17%"
},
"broiler.shed": {
"g": "Broiler chicken",
"n": "Shed",
"u": "Rs each",
"lo": 180,
"v": 300,
"hi": 420,
"c": "Medium",
"s": "From official unit costs"
},
"broiler.lab": {
"g": "Broiler chicken",
"n": "Labour",
"u": "days each a year",
"lo": 0.15,
"v": 0.25,
"hi": 0.4,
"c": "Low",
"s": "Planning estimate"
},
"broiler.vet": {
"g": "Broiler chicken",
"n": "Medicine and litter",
"u": "Rs each",
"lo": 7.0,
"v": 14,
"hi": 28,
"c": "Low",
"s": "Planning estimate"
},
"khaki.price": {
"g": "Khaki Campbell duck",
"n": "Chick or duckling",
"u": "Rs each",
"lo": 80,
"v": 110,
"hi": 160,
"c": "Low",
"s": "Planning estimate"
},
"khaki.eggs": {
"g": "Khaki Campbell duck",
"n": "Eggs in the laying year",
"u": "eggs",
"lo": 160,
"v": 181,
"hi": 195,
"c": "High",
"s": "KVK Dhubri and Darrang: 181-186 eggs, 12.5-13% die, income 1.9 to 2.1 times cost"
},
"khaki.egg": {
"g": "Khaki Campbell duck",
"n": "Egg price",
"u": "Rs each",
"lo": 8,
"v": 10,
"hi": 13,
"c": "Low",
"s": "Planning estimate from retail prices"
},
"khaki.wt": {
"g": "Khaki Campbell duck",
"n": "Weight when sold old",
"u": "kg",
"lo": 1.6,
"v": 1.8,
"hi": 2,
"c": "Medium",
"s": "KVK Dhubri and Darrang: 181-186 eggs, 12.5-13% die, income 1.9 to 2.1 times cost"
},
"khaki.kg": {
"g": "Khaki Campbell duck",
"n": "Live price",
"u": "Rs a kg",
"lo": 200,
"v": 240,
"hi": 300,
"c": "Low",
"s": "Planning estimate from retail duck and chicken prices"
},
"khaki.feed": {
"g": "Khaki Campbell duck",
"n": "Bought feed",
"u": "Rs each a year",
"lo": 500,
"v": 750,
"hi": 1000,
"c": "Low",
"s": "Set from the published income to cost ratio"
},
"khaki.mort": {
"g": "Khaki Campbell duck",
"n": "Die in a year",
"u": "%",
"lo": 8,
"v": 13,
"hi": 20,
"c": "High",
"s": "KVK Dhubri and Darrang: 181-186 eggs, 12.5-13% die, income 1.9 to 2.1 times cost"
},
"khaki.shed": {
"g": "Khaki Campbell duck",
"n": "Night shelter",
"u": "Rs each",
"lo": 80,
"v": 150,
"hi": 300,
"c": "Low",
"s": "Planning estimate"
},
"khaki.lab": {
"g": "Khaki Campbell duck",
"n": "Labour",
"u": "days each a year",
"lo": 0.3,
"v": 0.5,
"hi": 0.9,
"c": "Low",
"s": "Planning estimate"
},
"khaki.vet": {
"g": "Khaki Campbell duck",
"n": "Medicine",
"u": "Rs each a year",
"lo": 8,
"v": 15,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"pati.price": {
"g": "Pati, local duck",
"n": "Chick or duckling",
"u": "Rs each",
"lo": 60,
"v": 90,
"hi": 130,
"c": "Low",
"s": "Planning estimate"
},
"pati.eggs": {
"g": "Pati, local duck",
"n": "Eggs in the laying year",
"u": "eggs",
"lo": 60,
"v": 80,
"hi": 95,
"c": "High",
"s": "Dhubri study: about 80 eggs a year"
},
"pati.egg": {
"g": "Pati, local duck",
"n": "Egg price",
"u": "Rs each",
"lo": 9,
"v": 12,
"hi": 15,
"c": "Low",
"s": "Planning estimate from retail prices"
},
"pati.wt": {
"g": "Pati, local duck",
"n": "Weight when sold old",
"u": "kg",
"lo": 1.3,
"v": 1.5,
"hi": 1.8,
"c": "Medium",
"s": "Dhubri study: about 80 eggs a year"
},
"pati.kg": {
"g": "Pati, local duck",
"n": "Live price",
"u": "Rs a kg",
"lo": 240,
"v": 290,
"hi": 350,
"c": "Low",
"s": "Planning estimate from retail duck and chicken prices"
},
"pati.feed": {
"g": "Pati, local duck",
"n": "Bought feed",
"u": "Rs each a year",
"lo": 100,
"v": 250,
"hi": 400,
"c": "Low",
"s": "Set from the published income to cost ratio"
},
"pati.mort": {
"g": "Pati, local duck",
"n": "Die in a year",
"u": "%",
"lo": 6,
"v": 11,
"hi": 18,
"c": "High",
"s": "Dhubri study: about 80 eggs a year"
},
"pati.shed": {
"g": "Pati, local duck",
"n": "Night shelter",
"u": "Rs each",
"lo": 80,
"v": 150,
"hi": 300,
"c": "Low",
"s": "Planning estimate"
},
"pati.lab": {
"g": "Pati, local duck",
"n": "Labour",
"u": "days each a year",
"lo": 0.3,
"v": 0.5,
"hi": 0.9,
"c": "Low",
"s": "Planning estimate"
},
"pati.vet": {
"g": "Pati, local duck",
"n": "Medicine",
"u": "Rs each a year",
"lo": 8,
"v": 15,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"kamrupa.price": {
"g": "Kamrupa hen",
"n": "Chick or duckling",
"u": "Rs each",
"lo": 50,
"v": 75,
"hi": 110,
"c": "Low",
"s": "Planning estimate"
},
"kamrupa.eggs": {
"g": "Kamrupa hen",
"n": "Eggs in the laying year",
"u": "eggs",
"lo": 118,
"v": 138,
"hi": 148,
"c": "High",
"s": "Assam field data: 138 eggs a year, against 76 for a local hen"
},
"kamrupa.egg": {
"g": "Kamrupa hen",
"n": "Egg price",
"u": "Rs each",
"lo": 6,
"v": 8,
"hi": 10,
"c": "Low",
"s": "Planning estimate from retail prices"
},
"kamrupa.wt": {
"g": "Kamrupa hen",
"n": "Weight when sold old",
"u": "kg",
"lo": 1.6,
"v": 1.9,
"hi": 2.2,
"c": "Medium",
"s": "Assam field data: 138 eggs a year, against 76 for a local hen"
},
"kamrupa.kg": {
"g": "Kamrupa hen",
"n": "Live price",
"u": "Rs a kg",
"lo": 230,
"v": 280,
"hi": 340,
"c": "Low",
"s": "Planning estimate from retail duck and chicken prices"
},
"kamrupa.feed": {
"g": "Kamrupa hen",
"n": "Bought feed",
"u": "Rs each a year",
"lo": 330,
"v": 480,
"hi": 700,
"c": "Low",
"s": "Set from the published income to cost ratio"
},
"kamrupa.mort": {
"g": "Kamrupa hen",
"n": "Die in a year",
"u": "%",
"lo": 8,
"v": 12,
"hi": 22,
"c": "High",
"s": "Assam field data: 138 eggs a year, against 76 for a local hen"
},
"kamrupa.shed": {
"g": "Kamrupa hen",
"n": "Night shelter",
"u": "Rs each",
"lo": 80,
"v": 150,
"hi": 300,
"c": "Low",
"s": "Planning estimate"
},
"kamrupa.lab": {
"g": "Kamrupa hen",
"n": "Labour",
"u": "days each a year",
"lo": 0.3,
"v": 0.5,
"hi": 0.9,
"c": "Low",
"s": "Planning estimate"
},
"kamrupa.vet": {
"g": "Kamrupa hen",
"n": "Medicine",
"u": "Rs each a year",
"lo": 8,
"v": 15,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"potato.yield": {
"g": "Potato",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1000,
"v": 1400,
"hi": 2100,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"potato.price": {
"g": "Potato",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 8,
"v": 14,
"hi": 22,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"potato.mat": {
"g": "Potato",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 9605,
"v": 13207,
"hi": 18009,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 24,012 in all, a little over half for materials"
},
"potato.lab": {
"g": "Potato",
"n": "Labour",
"u": "days a bigha",
"lo": 19,
"v": 27,
"hi": 41,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"cabbage.yield": {
"g": "Cabbage",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1700,
"v": 2500,
"hi": 3340,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"cabbage.price": {
"g": "Cabbage",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 3,
"v": 8,
"hi": 16,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"cabbage.mat": {
"g": "Cabbage",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 6060,
"v": 8332,
"hi": 11362,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 15,150 in all, a little over half for materials"
},
"cabbage.lab": {
"g": "Cabbage",
"n": "Labour",
"u": "days a bigha",
"lo": 12,
"v": 17,
"hi": 26,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"caul.yield": {
"g": "Cauliflower",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1300,
"v": 2000,
"hi": 2600,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"caul.price": {
"g": "Cauliflower",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 3,
"v": 10,
"hi": 22,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"caul.mat": {
"g": "Cauliflower",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 6048,
"v": 8316,
"hi": 11340,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 15,120 in all, a little over half for materials"
},
"caul.lab": {
"g": "Cauliflower",
"n": "Labour",
"u": "days a bigha",
"lo": 12,
"v": 17,
"hi": 26,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"tomato.yield": {
"g": "Tomato",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1500,
"v": 2600,
"hi": 4700,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"tomato.price": {
"g": "Tomato",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 6,
"v": 12,
"hi": 28,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"tomato.mat": {
"g": "Tomato",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 5480,
"v": 7534,
"hi": 10274,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 13,699 in all, a little over half for materials"
},
"tomato.lab": {
"g": "Tomato",
"n": "Labour",
"u": "days a bigha",
"lo": 11,
"v": 15,
"hi": 23,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"brinjal.yield": {
"g": "Brinjal",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1300,
"v": 2200,
"hi": 2700,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"brinjal.price": {
"g": "Brinjal",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 8,
"v": 15,
"hi": 28,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"brinjal.mat": {
"g": "Brinjal",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 5179,
"v": 7121,
"hi": 9711,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 12,948 in all, a little over half for materials"
},
"brinjal.lab": {
"g": "Brinjal",
"n": "Labour",
"u": "days a bigha",
"lo": 10,
"v": 15,
"hi": 22,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"radish.yield": {
"g": "Radish",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1300,
"v": 1900,
"hi": 2400,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"radish.price": {
"g": "Radish",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 3,
"v": 7,
"hi": 14,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"radish.mat": {
"g": "Radish",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 4502,
"v": 6190,
"hi": 8440,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 11,254 in all, a little over half for materials"
},
"radish.lab": {
"g": "Radish",
"n": "Labour",
"u": "days a bigha",
"lo": 9,
"v": 13,
"hi": 19,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"bean.yield": {
"g": "French bean",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 800,
"v": 1200,
"hi": 1600,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"bean.price": {
"g": "French bean",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 15,
"v": 26,
"hi": 45,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"bean.mat": {
"g": "French bean",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 5200,
"v": 7150,
"hi": 9750,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 13,000 in all, a little over half for materials"
},
"bean.lab": {
"g": "French bean",
"n": "Labour",
"u": "days a bigha",
"lo": 10,
"v": 15,
"hi": 22,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"greens.yield": {
"g": "Leafy greens (Lai, Paleng)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 700,
"v": 1050,
"hi": 1350,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"greens.price": {
"g": "Leafy greens (Lai, Paleng)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 7,
"v": 13,
"hi": 25,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"greens.mat": {
"g": "Leafy greens (Lai, Paleng)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 3200,
"v": 4400,
"hi": 6000,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 8,000 in all, a little over half for materials"
},
"greens.lab": {
"g": "Leafy greens (Lai, Paleng)",
"n": "Labour",
"u": "days a bigha",
"lo": 6,
"v": 9,
"hi": 14,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"mustard.yield": {
"g": "Mustard",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 60,
"v": 95,
"hi": 150,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"mustard.price": {
"g": "Mustard",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 52,
"v": 62,
"hi": 72,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"mustard.mat": {
"g": "Mustard",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 2507,
"v": 3447,
"hi": 4700,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 6,267 in all, a little over half for materials"
},
"mustard.lab": {
"g": "Mustard",
"n": "Labour",
"u": "days a bigha",
"lo": 5,
"v": 7,
"hi": 11,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"okra.yield": {
"g": "Okra (Bhendi)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1200,
"v": 1900,
"hi": 2650,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"okra.price": {
"g": "Okra (Bhendi)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 10,
"v": 18,
"hi": 35,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"okra.mat": {
"g": "Okra (Bhendi)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 8696,
"v": 11956,
"hi": 16304,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 21,739 in all, a little over half for materials"
},
"okra.lab": {
"g": "Okra (Bhendi)",
"n": "Labour",
"u": "days a bigha",
"lo": 17,
"v": 24,
"hi": 37,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"ridge.yield": {
"g": "Ridge gourd (Jika)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 850,
"v": 1350,
"hi": 1740,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"ridge.price": {
"g": "Ridge gourd (Jika)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 8,
"v": 14,
"hi": 28,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"ridge.mat": {
"g": "Ridge gourd (Jika)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 5600,
"v": 7700,
"hi": 10500,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 14,000 in all, a little over half for materials"
},
"ridge.lab": {
"g": "Ridge gourd (Jika)",
"n": "Labour",
"u": "days a bigha",
"lo": 11,
"v": 16,
"hi": 24,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"bottle.yield": {
"g": "Bottle gourd (Lau)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1300,
"v": 2100,
"hi": 3300,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"bottle.price": {
"g": "Bottle gourd (Lau)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 5,
"v": 10,
"hi": 20,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"bottle.mat": {
"g": "Bottle gourd (Lau)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 5600,
"v": 7700,
"hi": 10500,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 14,000 in all, a little over half for materials"
},
"bottle.lab": {
"g": "Bottle gourd (Lau)",
"n": "Labour",
"u": "days a bigha",
"lo": 11,
"v": 16,
"hi": 24,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"pumpkin.yield": {
"g": "Pumpkin (Ronga lau)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 1200,
"v": 1900,
"hi": 2670,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"pumpkin.price": {
"g": "Pumpkin (Ronga lau)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 6,
"v": 11,
"hi": 18,
"c": "Medium",
"s": "Kharupetia wholesale reports, Dec 2024 to Dec 2026"
},
"pumpkin.mat": {
"g": "Pumpkin (Ronga lau)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 4400,
"v": 6050,
"hi": 8250,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 11,000 in all, a little over half for materials"
},
"pumpkin.lab": {
"g": "Pumpkin (Ronga lau)",
"n": "Labour",
"u": "days a bigha",
"lo": 9,
"v": 12,
"hi": 19,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"cucumber.yield": {
"g": "Cucumber (Tiyoh)",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 550,
"v": 750,
"hi": 1000,
"c": "Medium",
"s": "AAU Package of Practices 2021 for months and yield"
},
"cucumber.price": {
"g": "Cucumber (Tiyoh)",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 10,
"v": 20,
"hi": 35,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"cucumber.mat": {
"g": "Cucumber (Tiyoh)",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 4800,
"v": 6600,
"hi": 9000,
"c": "Low",
"s": "Cost estimated from similar crops: about Rs 12,000 in all, a little over half for materials"
},
"cucumber.lab": {
"g": "Cucumber (Tiyoh)",
"n": "Labour",
"u": "days a bigha",
"lo": 9,
"v": 14,
"hi": 20,
"c": "Low",
"s": "Cost estimated from similar crops; the rest of the cost at Rs 400 a day"
},
"ginger.yield": {
"g": "Ginger",
"n": "Harvest in the right season",
"u": "kg a bigha",
"lo": 700,
"v": 1100,
"hi": 1700,
"c": "Low",
"s": "AAU Package of Practices 2021 for months and yield"
},
"ginger.price": {
"g": "Ginger",
"n": "Farm price in the main season",
"u": "Rs a kg",
"lo": 18,
"v": 35,
"hi": 70,
"c": "Low",
"s": "Estimated from Guwahati retail prices"
},
"ginger.mat": {
"g": "Ginger",
"n": "Seed, manure, sprays",
"u": "Rs a bigha",
"lo": 11062,
"v": 15211,
"hi": 20742,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24: about Rs 27,656 in all, a little over half for materials"
},
"ginger.lab": {
"g": "Ginger",
"n": "Labour",
"u": "days a bigha",
"lo": 22,
"v": 31,
"hi": 47,
"c": "Medium",
"s": "NABARD Darrang scale of finance 2023-24; the rest of the cost at Rs 400 a day"
},
"cap.veg": {
"g": "Market limits",
"n": "One vegetable you can sell at full price",
"u": "kg a month",
"lo": 400,
"v": 900,
"hi": 2500,
"c": "Low",
"s": "Planning estimate. Beyond this the price falls"
},
"weed.skip": {
"g": "Monthly choices",
"n": "Crop lost if you do not weed",
"u": "%",
"lo": 25,
"v": 37,
"hi": 60,
"c": "Medium",
"s": "37% in an Assam trial of wet-sown rice; other Assam work says 50-65%. Vegetables assumed similar"
},
"weed.half": {
"g": "Monthly choices",
"n": "Crop lost if you weed only once, quickly",
"u": "%",
"lo": 6,
"v": 12,
"hi": 20,
"c": "Low",
"s": "Planning estimate"
},
"sub1.save": {
"g": "Monthly choices",
"n": "Flood loss avoided by Ranjit-Sub1 rice",
"u": "%",
"lo": 25,
"v": 45,
"hi": 65,
"c": "Medium",
"s": "Sister variety Swarna-Sub1 gave about 45% more after 10 days under water; no loss in dry years"
},
"joha.yield": {
"g": "Monthly choices",
"n": "Joha yield compared with ordinary Sali rice",
"u": "%",
"lo": 45,
"v": 62,
"hi": 80,
"c": "Low",
"s": "Assam: 43,298 tonnes from 21,662 ha in 2024-25; older types 1-1.5 tonnes a ha"
},
"joha.price": {
"g": "Monthly choices",
"n": "Joha paddy, farm price",
"u": "Rs a kg",
"lo": 28,
"v": 38,
"hi": 55,
"c": "Low",
"s": "Planning estimate. Shop price of Joha rice was Rs 80, then Rs 160; growers say traders keep most of the rise"
},
"feed.milk": {
"g": "Monthly choices",
"n": "Extra milk from 1 kg more concentrate",
"u": "litres",
"lo": 0.5,
"v": 0.7,
"hi": 0.9,
"c": "Medium",
"s": "0.7 litre per kg in an ILRI trial in Bihar"
},
"year.seed": {
"g": "Monthly choices",
"n": "Yearling fish cost, compared with small fingerlings",
"u": "times",
"lo": 1.7,
"v": 2.2,
"hi": 3,
"c": "Low",
"s": "Planning estimate"
},
"year.gain": {
"g": "Monthly choices",
"n": "Extra harvest from yearling fish",
"u": "%",
"lo": 8,
"v": 15,
"hi": 25,
"c": "Low",
"s": "Planning estimate"
},
"pest.leave": {
"g": "Monthly choices",
"n": "Crop lost if pests are left alone",
"u": "%",
"lo": 15,
"v": 30,
"hi": 50,
"c": "Low",
"s": "Planning estimate"
},
"pest.cost": {
"g": "Monthly choices",
"n": "Traps and neem spray",
"u": "Rs a bigha",
"lo": 500,
"v": 1000,
"hi": 1800,
"c": "Low",
"s": "Planning estimate"
},
"pump.cost": {
"g": "Monthly choices",
"n": "Hiring a pump for a month",
"u": "Rs a bigha",
"lo": 700,
"v": 1200,
"hi": 2000,
"c": "Low",
"s": "Planning estimate"
},
"haat.up": {
"g": "Monthly choices",
"n": "Better price if you sell at the weekly market yourself",
"u": "%",
"lo": 12,
"v": 25,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"haat.days": {
"g": "Monthly choices",
"n": "Extra work to sell at the weekly market",
"u": "days a month",
"lo": 3,
"v": 5,
"hi": 8,
"c": "Low",
"s": "Planning estimate"
},
"haat.cost": {
"g": "Monthly choices",
"n": "Transport and market fee",
"u": "Rs a month",
"lo": 400,
"v": 900,
"hi": 1600,
"c": "Low",
"s": "Planning estimate"
},
"store.up": {
"g": "Monthly choices",
"n": "Paddy price rise for each month after harvest",
"u": "%",
"lo": 1,
"v": 3,
"hi": 5,
"c": "Low",
"s": "Planning estimate"
},
"store.paddy": {
"g": "Monthly choices",
"n": "Stored paddy lost to damp and rats",
"u": "% a month",
"lo": 0.7,
"v": 1.5,
"hi": 3,
"c": "Low",
"s": "Planning estimate"
},
"store.potato": {
"g": "Monthly choices",
"n": "Stored potato or pumpkin that rots at home",
"u": "% a month",
"lo": 3,
"v": 7,
"hi": 14,
"c": "Low",
"s": "Planning estimate"
},
"low.flood": {
"g": "High and low land",
"n": "Flood damage on low land, compared with middle land",
"u": "times",
"lo": 1.1,
"v": 1.25,
"hi": 1.5,
"c": "Low",
"s": "Planning estimate"
},
"high.flood": {
"g": "High and low land",
"n": "Flood damage on high land, compared with middle land",
"u": "times",
"lo": 0.2,
"v": 0.4,
"hi": 0.7,
"c": "Low",
"s": "Planning estimate"
},
"low.veg": {
"g": "High and low land",
"n": "Vegetables lost on low land in each rainy month",
"u": "%",
"lo": 10,
"v": 22,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"low.tree": {
"g": "High and low land",
"n": "Lemon and banana health lost on low land in each rainy month",
"u": "%",
"lo": 6,
"v": 13,
"hi": 25,
"c": "Low",
"s": "AAU: lemon must not stand in water. The size is an estimate"
},
"high.rice": {
"g": "High and low land",
"n": "Rice yield lost on high land, where water runs off",
"u": "%",
"lo": 15,
"v": 30,
"hi": 45,
"c": "Low",
"s": "Planning estimate"
},
"high.pond": {
"g": "High and low land",
"n": "Fish growth lost in a pond on high, leaky land",
"u": "%",
"lo": 8,
"v": 18,
"hi": 30,
"c": "Low",
"s": "Planning estimate"
},
"high.pump": {
"g": "High and low land",
"n": "Filling a leaky pond in the dry months",
"u": "Rs a bigha a month",
"lo": 600,
"v": 1400,
"hi": 2500,
"c": "Low",
"s": "Planning estimate"
},
"low.ill": {
"g": "High and low land",
"n": "Animal deaths in a shed on low, wet land",
"u": "times normal",
"lo": 1.2,
"v": 1.6,
"hi": 2.2,
"c": "Low",
"s": "IS 11786 asks for dry, raised, drained ground. The size is an estimate"
},
"bird.free": {
"g": "Poultry and pigs",
"n": "Hens and ducks that find most of their own food",
"u": "a bigha",
"lo": 8,
"v": 20,
"hi": 40,
"c": "Low",
"s": "Planning estimate; Assam families usually keep 5-20 birds"
},
"bird.full": {
"g": "Poultry and pigs",
"n": "Bought feed for each bird beyond that",
"u": "Rs a year",
"lo": 1000,
"v": 1350,
"hi": 1700,
"c": "Low",
"s": "About 120 g a day at Rs 30 a kg"
},
"spare.days": {
"g": "Monthly choices",
"n": "Day work found in a quiet month",
"u": "days",
"lo": 3,
"v": 7,
"hi": 12,
"c": "Low",
"s": "Planning estimate"
},
"spare.mend": {
"g": "Monthly choices",
"n": "Less flood damage after mending banks and sheds",
"u": "%",
"lo": 10,
"v": 20,
"hi": 35,
"c": "Low",
"s": "Planning estimate"
},
"spare.soil": {
"g": "Monthly choices",
"n": "Fertiliser saved by making compost",
"u": "%",
"lo": 8,
"v": 15,
"hi": 25,
"c": "Low",
"s": "Planning estimate"
},
"lemon.gap": {
"g": "Lemon and fodder",
"n": "Space between lemon plants",
"u": "m",
"lo": 2.5,
"v": 3,
"hi": 4,
"c": "High",
"s": "AAU Package of Practices: 3 m x 3 m"
},
"areca.gap": {
"g": "Banana and areca nut",
"n": "Space between areca palms",
"u": "m",
"lo": 2.5,
"v": 2.75,
"hi": 3,
"c": "High",
"s": "AAU Package of Practices: 2.75 m x 2.75 m"
},
"banana.gap": {
"g": "Banana and areca nut",
"n": "Space between banana plants",
"u": "m",
"lo": 1.8,
"v": 2.1,
"hi": 2.4,
"c": "High",
"s": "AAU Package of Practices: 1.8 to 2.4 m by variety"
},
"hedge.save": {
"g": "Lemon and fodder",
"n": "Fewer stray cattle with a full lemon border",
"u": "%",
"lo": 20,
"v": 45,
"hi": 70,
"c": "Low",
"s": "Planning estimate; lemon is thorny"
},
"tiller.cost": {
"g": "Machines and safety",
"n": "Power tiller, 8-12 HP",
"u": "Rs",
"lo": 160000,
"v": 190000,
"hi": 220000,
"c": "High",
"s": "Assam dealers, 2025: Rs 1.6-2.2 lakh"
},
"tiller.save": {
"g": "Machines and safety",
"n": "Crop work saved by a power tiller",
"u": "%",
"lo": 15,
"v": 25,
"hi": 40,
"c": "Low",
"s": "Planning estimate"
},
"tiller.hire": {
"g": "Machines and safety",
"n": "Ploughing hire you no longer pay",
"u": "Rs a bigha a crop",
"lo": 500,
"v": 900,
"hi": 1400,
"c": "Low",
"s": "Planning estimate"
},
"tiller.rent": {
"g": "Machines and safety",
"n": "Earned by ploughing for neighbours, after diesel",
"u": "Rs a year",
"lo": 8000,
"v": 20000,
"hi": 40000,
"c": "Low",
"s": "Planning estimate"
},
"weeder.cost": {
"g": "Machines and safety",
"n": "Power weeder, 2-5 HP",
"u": "Rs",
"lo": 30000,
"v": 45000,
"hi": 95000,
"c": "High",
"s": "Assam dealers, 2025: mini tillers Rs 30,000-95,000"
},
"weeder.save": {
"g": "Machines and safety",
"n": "Vegetable and lemon work saved by a power weeder",
"u": "%",
"lo": 10,
"v": 20,
"hi": 30,
"c": "Low",
"s": "Planning estimate"
},
"chaff.cost": {
"g": "Machines and safety",
"n": "Electric chaff cutter, 3 HP",
"u": "Rs",
"lo": 22000,
"v": 34000,
"hi": 45000,
"c": "Medium",
"s": "Online price list, 2026: Rs 34,000"
},
"chaff.save": {
"g": "Machines and safety",
"n": "Fodder saved by chopping it",
"u": "%",
"lo": 10,
"v": 20,
"hi": 30,
"c": "Low",
"s": "Planning estimate"
},
"milker.cost": {
"g": "Machines and safety",
"n": "Milking machine, one bucket",
"u": "Rs",
"lo": 18000,
"v": 37000,
"hi": 55000,
"c": "High",
"s": "2026 price guide: Rs 32,000-42,000 for 5-10 cows"
},
"milker.save": {
"g": "Machines and safety",
"n": "Cow work saved by a milking machine",
"u": "%",
"lo": 20,
"v": 35,
"hi": 50,
"c": "Low",
"s": "Planning estimate"
},
"aerator.cost": {
"g": "Machines and safety",
"n": "Pond aerator, 1 HP, for each bigha of water",
"u": "Rs",
"lo": 22000,
"v": 27000,
"hi": 43000,
"c": "High",
"s": "Online price list, 2026: Rs 27,000"
},
"aerator.gain": {
"g": "Machines and safety",
"n": "Extra fish with an aerator",
"u": "%",
"lo": 10,
"v": 20,
"hi": 35,
"c": "Low",
"s": "A Tripura field trial found better growth and survival; the size is an estimate"
},
"aerator.power": {
"g": "Machines and safety",
"n": "Electricity for one aerator",
"u": "Rs a month",
"lo": 500,
"v": 900,
"hi": 1800,
"c": "Low",
"s": "Planning estimate, about 4 hours a day"
},
"drip.cost": {
"g": "Machines and safety",
"n": "Drip irrigation",
"u": "Rs a bigha",
"lo": 12000,
"v": 18000,
"hi": 26000,
"c": "Low",
"s": "Planning estimate"
},
"drip.gain": {
"g": "Machines and safety",
"n": "Extra vegetables, lemon and banana with drip",
"u": "%",
"lo": 18,
"v": 24,
"hi": 32,
"c": "Medium",
"s": "Review of Assam studies: 18-32% more"
},
"fence.cost": {
"g": "Machines and safety",
"n": "Solar fence",
"u": "Rs a bigha",
"lo": 5000,
"v": 9000,
"hi": 14000,
"c": "Low",
"s": "Planning estimate"
},
"lights.cost": {
"g": "Machines and safety",
"n": "Solar lights and a camera",
"u": "Rs",
"lo": 9000,
"v": 16000,
"hi": 28000,
"c": "Low",
"s": "Planning estimate"
},
"store.cost": {
"g": "Machines and safety",
"n": "Raised storehouse (Bhoral)",
"u": "Rs",
"lo": 20000,
"v": 35000,
"hi": 60000,
"c": "Low",
"s": "Planning estimate"
},
"mill.cost": {
"g": "Machines and safety",
"n": "Small rice mill, 3 HP",
"u": "Rs",
"lo": 20000,
"v": 32000,
"hi": 45000,
"c": "High",
"s": "Online price lists, 2026: Rs 23,500-34,000"
},
"mill.price": {
"g": "Machines and safety",
"n": "Rice sold from your own mill",
"u": "Rs a kg",
"lo": 36,
"v": 42,
"hi": 50,
"c": "Low",
"s": "Planning estimate"
},
"mill.out": {
"g": "Machines and safety",
"n": "Rice from 100 kg of paddy",
"u": "kg",
"lo": 58,
"v": 62,
"hi": 67,
"c": "Medium",
"s": "Maker states 93 kg rice from 150 kg paddy"
},
"mill.run": {
"g": "Machines and safety",
"n": "Power and cleaning for milling",
"u": "Rs a kg of paddy",
"lo": 0.7,
"v": 1.2,
"hi": 2,
"c": "Low",
"s": "Planning estimate"
},
"doi.cost": {
"g": "Machines and safety",
"n": "Curd and paneer unit",
"u": "Rs",
"lo": 50000,
"v": 85000,
"hi": 140000,
"c": "Low",
"s": "Planning estimate"
},
"doi.price": {
"g": "Machines and safety",
"n": "Curd and paneer, for each litre of milk used",
"u": "Rs",
"lo": 55,
"v": 66,
"hi": 85,
"c": "Low",
"s": "Planning estimate"
},
"doi.run": {
"g": "Machines and safety",
"n": "Fuel, cups and culture",
"u": "Rs a litre",
"lo": 6,
"v": 9,
"hi": 14,
"c": "Low",
"s": "Planning estimate"
},
"doi.cap": {
"g": "Machines and safety",
"n": "Milk you can turn into curd and sell",
"u": "litres a day",
"lo": 8,
"v": 15,
"hi": 30,
"c": "Low",
"s": "Planning estimate"
},
"compost.cost": {
"g": "Machines and safety",
"n": "Vermicompost beds and shed",
"u": "Rs",
"lo": 20000,
"v": 35000,
"hi": 60000,
"c": "Low",
"s": "Planning estimate"
},
"compost.price": {
"g": "Machines and safety",
"n": "Vermicompost, bulk price",
"u": "Rs a kg",
"lo": 8,
"v": 9,
"hi": 15,
"c": "Medium",
"s": "Morigaon and Jorhat: Rs 8 in bulk, Rs 15 in the market"
},
"cart.cost": {
"g": "Machines and safety",
"n": "Electric cargo rickshaw",
"u": "Rs",
"lo": 126000,
"v": 144000,
"hi": 190000,
"c": "High",
"s": "2026 price list: Rs 1.44 lakh"
},
"cold.cost": {
"g": "Machines and safety",
"n": "Solar cold room, 5 tonnes",
"u": "Rs",
"lo": 1000000,
"v": 1300000,
"hi": 1770000,
"c": "High",
"s": "Sellers and reports: Rs 10-17.7 lakh"
},
"cold.rent": {
"g": "Machines and safety",
"n": "Neighbours pay to use your cold room",
"u": "Rs a month",
"lo": 3000,
"v": 9000,
"hi": 18000,
"c": "Low",
"s": "Planning estimate"
},
"pay.worker": {
"g": "People and land",
"n": "Farm worker, full time",
"u": "Rs a month",
"lo": 9000,
"v": 11000,
"hi": 14000,
"c": "Medium",
"s": "Assam Agricultural University pays unskilled workers Rs 10,976"
},
"pay.manager": {
"g": "People and land",
"n": "Farm manager who also sells",
"u": "Rs a month",
"lo": 12000,
"v": 15000,
"hi": 22000,
"c": "Medium",
"s": "Assam livestock agency pays supervisors Rs 15,000"
},
"pay.guard": {
"g": "People and land",
"n": "Night guard",
"u": "Rs a month",
"lo": 7000,
"v": 9000,
"hi": 12000,
"c": "Low",
"s": "Planning estimate"
},
"land.buy": {
"g": "People and land",
"n": "Farm land, middle height",
"u": "Rs a bigha",
"lo": 150000,
"v": 300000,
"hi": 600000,
"c": "Low",
"s": "A court award of Rs 1.5 lakh in Goalpara; an owner in Barpeta asked Rs 3.4 lakh"
},
"land.rent": {
"g": "People and land",
"n": "Farm land on rent",
"u": "Rs a bigha a year",
"lo": 3000,
"v": 5000,
"hi": 9000,
"c": "Low",
"s": "Planning estimate"
},
"banana.setup": {
"g": "Banana and areca nut",
"n": "Planting banana, with suckers",
"u": "Rs a bigha",
"lo": 20000,
"v": 27965,
"hi": 35000,
"c": "High",
"s": "NABARD Darrang: Rs 27,965"
},
"banana.yield": {
"g": "Banana and areca nut",
"n": "Banana bunches",
"u": "kg a bigha a year",
"lo": 2000,
"v": 2573,
"hi": 4700,
"c": "High",
"s": "State average 19,236 kg per ha; dwarf types reach 30-40 t"
},
"banana.price": {
"g": "Banana and areca nut",
"n": "Banana farm price",
"u": "Rs a kg",
"lo": 8,
"v": 13,
"hi": 20,
"c": "Low",
"s": "Planning estimate"
},
"banana.mat": {
"g": "Banana and areca nut",
"n": "Banana manure, props, sprays",
"u": "Rs a bigha a year",
"lo": 5000,
"v": 7500,
"hi": 11000,
"c": "Low",
"s": "Planning estimate"
},
"banana.lab": {
"g": "Banana and areca nut",
"n": "Banana labour",
"u": "days a bigha a year",
"lo": 10,
"v": 15,
"hi": 22,
"c": "Low",
"s": "Planning estimate"
},
"areca.setup": {
"g": "Banana and areca nut",
"n": "Planting areca nut, about 180 palms",
"u": "Rs a bigha",
"lo": 18000,
"v": 25719,
"hi": 34000,
"c": "High",
"s": "NABARD Darrang: Rs 0.778 lakh an acre"
},
"areca.yield": {
"g": "Banana and areca nut",
"n": "Areca nut, dry, from grown palms",
"u": "kg a bigha a year",
"lo": 50,
"v": 90,
"hi": 180,
"c": "Medium",
"s": "Set so income is near Rs 21,400 a bigha, from a study of 240 growers in Nagaon"
},
"areca.price": {
"g": "Banana and areca nut",
"n": "Dry areca nut price",
"u": "Rs a kg",
"lo": 170,
"v": 240,
"hi": 340,
"c": "Low",
"s": "Planning estimate"
},
"areca.mat": {
"g": "Banana and areca nut",
"n": "Areca manure and care",
"u": "Rs a bigha a year",
"lo": 1500,
"v": 2600,
"hi": 4500,
"c": "Medium",
"s": "Nagaon study: about Rs 5,100 in all"
},
"areca.lab": {
"g": "Banana and areca nut",
"n": "Areca labour, with climbing",
"u": "days a bigha a year",
"lo": 4,
"v": 6,
"hi": 10,
"c": "Medium",
"s": "Nagaon study"
}
},
"vars": [
{
"id": "lakhimi",
"k": "cow",
"name": "Lakhimi, local cow",
"look": "lakhimi",
"md": 8,
"ci": 15,
"fat": 5.3,
"note": "Assam's own breed. Little milk but rich in fat. Grazes for most of its food and rarely falls ill.",
"src": "ICAR breed record: 359 kg in 242 days, 445 days between calves",
"c": "High",
"dung": 5,
"labf": 0.45,
"shedf": 0.4
},
{
"id": "jersey",
"k": "cow",
"name": "Jersey cross",
"look": "jersey",
"md": 10,
"ci": 13,
"fat": 4.5,
"note": "The usual first dairy cow in Assam. Good milk, moderate feed, calves regularly.",
"src": "Assam field records: peak 8.8 litres, 394 days between calves; North-East average 7.0",
"c": "High",
"dung": 10,
"labf": 1,
"shedf": 1
},
{
"id": "hf",
"k": "cow",
"name": "Holstein (HF) cross",
"look": "hf",
"md": 10,
"ci": 14,
"fat": 3.7,
"note": "Most milk, but thinner milk, more feed and more trouble in heat and humidity.",
"src": "Assam field records: peak 11.0 litres, 422 days between calves",
"c": "High",
"dung": 13,
"labf": 1.1,
"shedf": 1.1
},
{
"id": "sahiwal",
"k": "cow",
"name": "Sahiwal",
"look": "sahiwal",
"md": 10,
"ci": 15,
"fat": 4.8,
"note": "Hardy Indian dairy breed. Must be brought from north India, so transport adds to the price.",
"src": "National breed data: 7.3 litres on farms, less in villages",
"c": "Medium",
"dung": 10,
"labf": 0.9,
"shedf": 1
},
{
"id": "gir",
"k": "cow",
"name": "Gir",
"look": "gir",
"md": 10,
"ci": 15,
"fat": 4.7,
"note": "Hardy and calm. Costly to bring from Gujarat; village yields are modest.",
"src": "Village yield 900 kg, farm yield 1,600 kg a lactation",
"c": "Low",
"dung": 10,
"labf": 0.9,
"shedf": 1
},
{
"id": "murrah",
"k": "cow",
"name": "Murrah buffalo",
"look": "murrah",
"md": 10,
"ci": 15,
"fat": 7.3,
"note": "Very rich milk at a high price. Needs a wallow or pond and more fodder.",
"src": "National breed data: 5.85 litres, 299 days in milk",
"c": "Medium",
"dung": 14,
"labf": 1,
"shedf": 1.1
},
{
"id": "hill",
"k": "goat",
"name": "Assam Hill goat",
"look": "hill",
"note": "Small, tough and has many kids, often twins. Suits Assam's wet climate.",
"src": "Assam breeding policy and field study",
"c": "High"
},
{
"id": "beetal",
"k": "goat",
"name": "Beetal cross",
"look": "beetal",
"note": "Heavier kids and quicker money per animal. Costs more to buy and feed.",
"src": "Crossing trials in Assam; weight is an estimate",
"c": "Medium"
},
{
"id": "sirohi",
"k": "goat",
"name": "Sirohi",
"look": "sirohi",
"note": "Big desert goat. Few twins, and wet monsoons are hard on it.",
"src": "FAO breed record: 21.3 kg at 12 months, 8.5% twins",
"c": "Medium"
},
{
"id": "rohu",
"k": "fish",
"name": "Rohu (Rou)",
"look": "rohu",
"level": "Middle",
"note": "Everyone buys it. Steady price, middle-water feeder.",
"src": "Assam market list Dec 2026 and JICA 2025 retail prices, less trader margin",
"c": "High",
"solo": false,
"grow": 0.95
},
{
"id": "catla",
"k": "fish",
"name": "Catla (Bahu)",
"look": "catla",
"level": "Top",
"note": "Grows big and sells well. Feeds near the surface.",
"src": "Assam market list Dec 2026 and JICA 2025 retail prices, less trader margin",
"c": "High",
"solo": false,
"grow": 1.1
},
{
"id": "mrigal",
"k": "fish",
"name": "Mrigal (Mirika)",
"look": "mrigal",
"level": "Bottom",
"note": "Cleans up the pond bottom. A little cheaper.",
"src": "Estimated from the rohu price",
"c": "Low",
"solo": false,
"grow": 0.85
},
{
"id": "silver",
"k": "fish",
"name": "Silver carp",
"look": "silver",
"level": "Top",
"note": "Grows fast on green water with little feed, but sells cheap and spoils fast.",
"src": "Estimated from the rohu price",
"c": "Low",
"solo": false,
"grow": 1.25
},
{
"id": "grass",
"k": "fish",
"name": "Grass carp",
"look": "grass",
"level": "Middle",
"note": "Eats grass and Napier, so it cuts feed cost.",
"src": "Estimated from the rohu price",
"c": "Low",
"solo": false,
"grow": 1.25
},
{
"id": "common",
"k": "fish",
"name": "Common carp",
"look": "common",
"level": "Bottom",
"note": "Fast bottom feeder. Muddies the water if overstocked.",
"src": "Estimated from the rohu price",
"c": "Low",
"solo": false,
"grow": 1.1
},
{
"id": "pabda",
"k": "fish",
"name": "Pabda",
"look": "pabda",
"level": "Extra",
"note": "Small, costly table fish. Added to a carp pond, it brings about 40 kg more a bigha.",
"src": "ICAR Tripura trials; Rs 300-400 a kg",
"c": "Medium",
"solo": false,
"grow": 0
},
{
"id": "pangas",
"k": "fish",
"name": "Pangas",
"look": "pangas",
"level": "Alone",
"note": "Huge harvest, but needs a lot of bought feed. Dies in cold weather, so it must be sold by November.",
"src": "NABARD model 18 t a ha; AAU farm price Rs 150 in tanks",
"c": "Medium",
"solo": true
},
{
"id": "magur",
"k": "fish",
"name": "Magur (local)",
"look": "magur",
"level": "Alone",
"note": "Top price and sold alive. Many young fish die, and seed is hard to get.",
"src": "Planning estimate; seed hatcheries in Nalbari",
"c": "Low",
"solo": true
},
{
"id": "hamp",
"k": "pig",
"m": "fat",
"name": "Hampshire cross pig",
"look": "hamp",
"lot": 3,
"mo": 8,
"unit": 1,
"note": "Grows fast to about 77 kg by 10 months. Good money, until swine fever comes.",
"src": "North-East crossbred trials: 77.5-90.7 kg at 10 months, 4.3 kg feed for each kg gained",
"c": "High"
},
{
"id": "doom",
"k": "pig",
"m": "fat",
"name": "Doom, local pig",
"look": "doom",
"lot": 3,
"mo": 7,
"unit": 1,
"note": "Small local pig. Eats kitchen and farm waste, so it costs little, but it stays light.",
"src": "Assam field data: 38.5 kg at 8 months",
"c": "High"
},
{
"id": "broiler",
"k": "bird",
"m": "fat",
"name": "Broiler chicken",
"look": "broiler",
"lot": 100,
"mo": 2,
"unit": 1,
"note": "Ready in about 45 days. Thin profit on each bird, and one disease can take a batch.",
"src": "Assam trial 2022: Rs 114.70 to grow each kg; rural farms lose up to 17%",
"c": "High"
},
{
"id": "khaki",
"k": "bird",
"m": "lay",
"duck": 1,
"name": "Khaki Campbell duck",
"look": "khaki",
"lot": 20,
"mo": 17,
"first": 5,
"unit": 8,
"note": "Best egg duck for village ponds. Handles wet land well.",
"src": "KVK Dhubri and Darrang: 181-186 eggs, 12.5-13% die, income 1.9 to 2.1 times cost",
"c": "High"
},
{
"id": "pati",
"k": "bird",
"m": "lay",
"duck": 1,
"name": "Pati, local duck",
"look": "pati",
"lot": 20,
"mo": 17,
"first": 5,
"unit": 8,
"note": "Assam's own duck. Few eggs, but finds most of its own food.",
"src": "Dhubri study: about 80 eggs a year",
"c": "High"
},
{
"id": "kamrupa",
"k": "bird",
"m": "lay",
"duck": 0,
"name": "Kamrupa hen",
"look": "kamrupa",
"lot": 20,
"mo": 17,
"first": 5,
"unit": 8,
"note": "Backyard hen bred by AAU for Assam. Brown eggs and good meat.",
"src": "Assam field data: 138 eggs a year, against 76 for a local hen",
"c": "High"
},
{
"id": "potato",
"k": "veg",
"name": "Potato",
"look": "potato",
"tag": "Winter",
"pm": 10,
"win": [
9,
10
],
"dur": 4,
"h": [
0,
0,
0.2,
0.8
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
0.75
],
"idx": [
0.949,
1.013,
1.203,
1.519,
1.899,
2.278,
2.532,
2.532,
2.405,
1.899,
1.456,
1.076
],
"water": 0.8,
"note": "Goes in after rice. Costly seed, steady demand, and it can be stored for a while.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "cabbage",
"k": "veg",
"name": "Cabbage",
"look": "cabbage",
"tag": "Winter",
"pm": 9,
"win": [
8,
9,
10
],
"dur": 4,
"h": [
0,
0,
0.45,
0.55
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
1,
0.75
],
"idx": [
0.943,
1.006,
1.195,
1.509,
1.887,
2.264,
2.516,
2.516,
2.39,
1.887,
1.447,
1.069
],
"water": 0.8,
"note": "Heavy crop, but everyone sells in December and January, and prices can fall to Rs 3.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "caul",
"k": "veg",
"name": "Cauliflower",
"look": "caul",
"tag": "Winter",
"pm": 8,
"win": [
7,
8,
9,
10
],
"dur": 4,
"h": [
0,
0,
0.5,
0.5
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
1,
1,
0.75
],
"idx": [
0.75,
0.8,
0.95,
1.2,
1.5,
1.8,
2.0,
2.0,
1.9,
1.5,
1.15,
0.85
],
"water": 0.8,
"note": "Early heads in October and November sell far better than late ones.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "tomato",
"k": "veg",
"name": "Tomato",
"look": "tomato",
"tag": "Winter",
"pm": 9,
"win": [
9,
10
],
"dur": 6,
"h": [
0,
0,
0.1,
0.3,
0.35,
0.25
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
0.75
],
"idx": [
0.906,
0.967,
1.148,
1.45,
1.813,
2.175,
2.417,
2.417,
2.296,
1.813,
1.39,
1.027
],
"water": 0.75,
"note": "Good money if disease stays away. Rots in rain.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "brinjal",
"k": "veg",
"name": "Brinjal",
"look": "brinjal",
"tag": "Winter",
"pm": 8,
"win": [
8,
9,
0,
1
],
"dur": 6,
"h": [
0,
0,
0.2,
0.3,
0.3,
0.2
],
"suit": [
1,
1,
0.75,
0.45,
0.15,
0.15,
0.45,
0.75,
1,
1,
0.75,
0.75
],
"idx": [
0.862,
0.92,
1.092,
1.379,
1.724,
2.069,
2.299,
2.299,
2.184,
1.724,
1.322,
0.977
],
"water": 0.85,
"note": "Picked for months. Needs sprays against shoot borer.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "radish",
"k": "veg",
"name": "Radish",
"look": "radish",
"tag": "Winter",
"pm": 9,
"win": [
7,
8,
9,
10
],
"dur": 2,
"h": [
0.2,
0.8
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
1,
1,
0.75
],
"idx": [
0.615,
0.656,
0.779,
0.984,
1.23,
1.475,
1.639,
1.639,
1.557,
1.23,
0.943,
0.697
],
"water": 0.85,
"note": "Ready in under two months. A good quick crop between others.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "bean",
"k": "veg",
"name": "French bean",
"look": "bean",
"tag": "Winter",
"pm": 9,
"win": [
9,
10,
11,
0,
1,
2
],
"dur": 4,
"h": [
0,
0.2,
0.45,
0.35
],
"suit": [
1,
1,
1,
0.75,
0.45,
0.15,
0.15,
0.45,
0.75,
1,
1,
1
],
"idx": [
0.857,
0.914,
1.086,
1.371,
1.714,
2.057,
2.286,
2.286,
2.171,
1.714,
1.314,
0.971
],
"water": 0.8,
"note": "Light to carry and sells well. Needs sticks or a bush variety.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "greens",
"k": "veg",
"name": "Leafy greens (Lai, Paleng)",
"look": "greens",
"tag": "Winter",
"pm": 8,
"win": [
8,
9,
10,
11
],
"dur": 3,
"h": [
0.2,
0.5,
0.3
],
"suit": [
0.75,
0.45,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
1,
1
],
"idx": [
0.508,
0.542,
0.644,
0.814,
1.017,
1.22,
1.356,
1.356,
1.288,
1.017,
0.78,
0.576
],
"water": 0.8,
"note": "Quick, cheap and sold every market day. Lots of picking.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "mustard",
"k": "veg",
"name": "Mustard",
"look": "mustard",
"tag": "Winter",
"pm": 10,
"win": [
9,
10
],
"dur": 4,
"h": [
0,
0,
0,
1
],
"suit": [
0.45,
0.15,
0.15,
0.15,
0.15,
0.15,
0.15,
0.45,
0.75,
1,
1,
0.75
],
"idx": [
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0
],
"water": 0.95,
"note": "Low cost and little work. Grows on the water left after rice.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "okra",
"k": "veg",
"name": "Okra (Bhendi)",
"look": "okra",
"tag": "Summer",
"pm": 2,
"win": [
0,
1,
2,
4,
5,
6
],
"dur": 5,
"h": [
0,
0.15,
0.35,
0.3,
0.2
],
"suit": [
1,
1,
1,
0.75,
1,
1,
1,
0.75,
0.45,
0.15,
0.45,
0.75
],
"idx": [
1.689,
1.794,
1.583,
1.266,
1.003,
0.897,
0.95,
1.055,
1.055,
1.108,
1.372,
1.583
],
"water": 0.9,
"note": "Best vegetable for the hot months. Must be picked every second day.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "ridge",
"k": "veg",
"name": "Ridge gourd (Jika)",
"look": "ridge",
"tag": "Summer",
"pm": 2,
"win": [
0,
1,
2,
3,
4
],
"dur": 5,
"h": [
0,
0.1,
0.3,
0.35,
0.25
],
"suit": [
1,
1,
1,
1,
1,
0.75,
0.45,
0.15,
0.15,
0.15,
0.45,
0.75
],
"idx": [
1.725,
1.833,
1.617,
1.294,
1.024,
0.916,
0.97,
1.078,
1.078,
1.132,
1.402,
1.617
],
"water": 0.9,
"note": "Grows on a bamboo frame. Sells steadily through the rains.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "bottle",
"k": "veg",
"name": "Bottle gourd (Lau)",
"look": "bottle",
"tag": "Summer",
"pm": 1,
"win": [
1,
2,
5,
6,
9,
10
],
"dur": 5,
"h": [
0,
0,
0.3,
0.4,
0.3
],
"suit": [
0.75,
1,
1,
0.75,
0.75,
1,
1,
0.75,
0.75,
1,
1,
0.75
],
"idx": [
1.608,
1.709,
1.508,
1.206,
0.955,
0.854,
0.905,
1.005,
1.005,
1.055,
1.307,
1.508
],
"water": 0.9,
"note": "Heavy, easy crop with three planting times a year. Low price.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "pumpkin",
"k": "veg",
"name": "Pumpkin (Ronga lau)",
"look": "pumpkin",
"tag": "Summer",
"pm": 1,
"win": [
0,
1,
2,
3,
8,
9
],
"dur": 5,
"h": [
0,
0,
0,
0.4,
0.6
],
"suit": [
1,
1,
1,
1,
0.75,
0.45,
0.45,
0.75,
1,
1,
0.75,
0.75
],
"idx": [
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0
],
"water": 0.9,
"note": "Little work, and it keeps for months, so you can wait for a price.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "cucumber",
"k": "veg",
"name": "Cucumber (Tiyoh)",
"look": "cucumber",
"tag": "Summer",
"pm": 2,
"win": [
2,
3,
10,
11
],
"dur": 3,
"h": [
0,
0.4,
0.6
],
"suit": [
0.75,
0.75,
1,
1,
0.75,
0.45,
0.15,
0.15,
0.45,
0.75,
1,
1
],
"idx": [
1.524,
1.619,
1.429,
1.143,
0.905,
0.81,
0.857,
0.952,
0.952,
1.0,
1.238,
1.429
],
"water": 0.85,
"note": "Fast summer crop. Best price before the rains.",
"src": "AAU Package of Practices 2021 for months and yield",
"c": "Medium"
},
{
"id": "ginger",
"k": "veg",
"name": "Ginger",
"look": "ginger",
"tag": "Rains",
"pm": 3,
"win": [
2,
3,
4
],
"dur": 9,
"h": [
0,
0,
0,
0,
0,
0,
0.1,
0.3,
0.6
],
"suit": [
0.45,
0.75,
1,
1,
1,
0.75,
0.45,
0.15,
0.15,
0.15,
0.15,
0.15
],
"idx": [
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0,
1.0
],
"water": 1,
"note": "Needs well-drained land and patience. The price jumps from year to year.",
"src": "NABARD Darrang scale of finance 2023-24",
"c": "Low"
}
],
"cal": {
"banana": {
"w": [
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333,
0.08333333333333333
],
"s": [
0.06,
0.05,
0.05,
0.06,
0.07,
0.08,
0.1,
0.12,
0.13,
0.12,
0.09,
0.07
]
},
"areca": {
"w": [
0.1,
0.08,
0.08,
0.08,
0.08,
0.08,
0.06,
0.06,
0.08,
0.1,
0.1,
0.1
],
"s": [
0.2,
0.15,
0.1,
0.05,
0,
0,
0,
0,
0,
0.1,
0.18,
0.22
]
},
"sali": {
"w": [
0.0,
0.0,
0.0,
0.0,
0.0,
0.15,
0.3,
0.1,
0.05,
0.05,
0.2,
0.15
],
"s": [
0.25,
0.1,
0.05,
0.0,
0.0,
0.0,
0.0,
0.0,
0.0,
0.0,
0.1,
0.5
]
},
"boro": {
"w": [
0.25,
0.15,
0.1,
0.1,
0.2,
0.05,
0.0,
0.0,
0.0,
0.0,
0.05,
0.1
],
"s": [
0.0,
0.0,
0.0,
0.0,
0.4,
0.45,
0.15,
0.0,
0.0,
0.0,
0.0,
0.0
]
},
"lemon": {
"w": [
0.04,
0.08,
0.1,
0.1,
0.1,
0.12,
0.12,
0.1,
0.08,
0.07,
0.05,
0.04
],
"s": [
0.04,
0.06,
0.09,
0.1,
0.11,
0.13,
0.13,
0.11,
0.09,
0.07,
0.04,
0.03
]
},
"napier": {
"w": [
0.03,
0.04,
0.08,
0.1,
0.12,
0.13,
0.13,
0.12,
0.1,
0.08,
0.04,
0.03
],
"s": [
0.03,
0.03,
0.07,
0.1,
0.13,
0.14,
0.14,
0.13,
0.11,
0.07,
0.03,
0.02
]
},
"pond": {
"w": [
0.12,
0.1,
0.1,
0.1,
0.08,
0.08,
0.07,
0.07,
0.07,
0.07,
0.06,
0.08
],
"s": [
0.25,
0.15,
0.1,
0.1,
0.0,
0.0,
0.0,
0.0,
0.0,
0.05,
0.1,
0.25
]
},
"cow": {
"w": [
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.08,
0.08,
0.08,
0.08
],
"s": [
0.08,
0.08,
0.08,
0.08,
0.085,
0.09,
0.09,
0.09,
0.085,
0.08,
0.08,
0.08
]
},
"goat": {
"w": [
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.085,
0.08,
0.08,
0.08,
0.08
],
"s": [
0.1,
0.03,
0.03,
0.2,
0.06,
0.08,
0.04,
0.04,
0.06,
0.16,
0.08,
0.12
]
}
},
"lemonGrow": [
0,
0.2,
0.5,
0.8,
1
],
"treeGrow": {
"banana": [
0.12,
1,
0.85
],
"areca": [
0,
0,
0,
0,
0.2,
0.45,
0.7,
0.9,
1
]
},
"treeLife": {
"banana": 36,
"areca": 0
},
"zones": [
[
"Never floods",
0.01
],
[
"Low risk, once in 20 years",
0.05
],
[
"Medium risk, once in 7 years",
0.15
],
[
"High risk, once in 3 years",
0.35
],
[
"River bank or char, most years",
0.6
]
],
"loss": {
"sali": 0.75,
"boro": 0.15,
"lemon": 0.5,
"napier": 0.45,
"pond": 0.75,
"veg": 0.9,
"banana": 0.45,
"areca": 0.1
},
"dist": [
[
"Average Assam land",
0,
1
],
[
"Barpeta",
68,
1.35
],
[
"Dhemaji",
46,
0.95
],
[
"Dhubri",
43,
0.85
],
[
"Jorhat",
43,
0.85
],
[
"Lakhimpur",
50,
1
],
[
"Morigaon",
70,
1.4
],
[
"Nagaon",
57,
1.15
],
[
"Nalbari",
51,
1
]
],
"mix": [
"silver",
"catla",
"rohu",
"grass",
"mrigal",
"common"
],
"mixw": [
15,
25,
25,
10,
15,
10
]
};
if(typeof module!=="undefined")module.exports=FARM_DATA;
