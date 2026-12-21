// Backend/src/config/fsrs.js
const { DefaultScheduler ,Rating} = require("ts-fsrs");

async function printNewCard() {
  const scheduler = await DefaultScheduler();
  const card = scheduler.newCard();
  console.dir(card, { depth: null });
  console.dir(scheduler.review({card,grade:Rating.Good}),{depth:null})

}


module.exports = printNewCard;