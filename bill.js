// bill.js - ანგარიშის გაყოფა სამეგობროში, რაც საქართველოში სირცხვილია ბიძი
const billText = "87";
const friends = 4;
const wallet = 25;

// Made in Taiwan - 2 TONA's Original Replica
const restoName = "2 კონა";

// მეტი და მეტი იმპროვიზაცია ედემისგან
const banner = `================================
             2 კონა
================================`;
const tyLetter = `================================
        შეგერგოს ლომო!
================================`

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

// ლუწია თუ კენტი აქანე მოწმდება
// ვერ გავიგე კონსოლში ეს უნდა გამომეტანა თუ არა...
const isEven = friends % 2 === 0;

const canPay = wallet >= share && bill > 0;


const checkout = `${banner}
სულ გადასხდელი: ${bill} GEL
შენი გადასახდელი: ${share} GEL

გადახდა შესაძლებელია: ${canPay}

გადასახდელი ნაშთი: ${leftover} GEL
${tyLetter}`;

console.log(checkout);

// დაიბეჭდება NaN, რადგან ten არის ჩაწერილი, როგორც string და არა, როგორც number
// მაგალითად, თუ ჩავწერთ Number("10") იგი დააბრუნებს რიცხვს
console.log(Number("ten"));
