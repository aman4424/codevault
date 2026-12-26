// Backend/src/config/fsrs.js
const { DefaultScheduler ,Rating} = require("ts-fsrs");

const schedulerPromise = DefaultScheduler();


module.exports ={
  schedulerPromise,
  Rating
}