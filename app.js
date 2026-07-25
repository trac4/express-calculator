const express = require('express');
const app = express()
const port = 3000

// grabbing utils
const mean = require('./utils/average');
const median = require('./utils/median');
const mode = require('./utils/mode');

//welcome page
app.get('/', (req, res) => {
  res.send(`Welcome. type into the address bar /mean, /mode, or /median with a nums query featuring a list of numbers to get their mean, median, or mode. For example to get the mean of 1 and 3, add to the current URL /mean?nums=1,3 and you will get a json response telling you that the mean is 2.`)
})

//mean route, shows errors for invalid queries
app.get('/mean', (req, res) => {

  const {nums} = req.query
  if (!nums) res.status(400).json({"ERROR 400": 'You must have the nums query followed by a a list of numbers'})

//   console.log(nums.split(','))

  const result = mean(nums.split(','))
//   console.log(result)
//   console.log(Number.isFinite(result))

//detects strings which are deemed as not finite, triggers 400 error to user. regular json displaying result is given otherwise (same applies for the other routes)
  Number.isFinite(result) === false? res.status(400).json({"ERROR 400": result}) : res.json({
    operation: 'Mean',
    submitted_nums: nums.split(',').map(n => Number(n)),
    output: result
  })
})

//median route, shows errors for invalid queries
app.get('/median', (req, res) => {

  const {nums} = req.query
  if (!nums) res.status(400).json({"ERROR 400": 'You must have the nums query followed by a a list of numbers'})

  const result = median(nums.split(','))

  Number.isFinite(result) === false? res.status(400).json({"ERROR 400": result}) : res.json({
    operation: 'median',
    submitted_nums: nums.split(',').map(n => Number(n)),
    output: result
  })
})

//mode route, shows errors for invalid queries
app.get('/mode', (req, res) => {

  const {nums} = req.query
  if (!nums) res.status(400).json({"ERROR 400": 'You must have the nums query followed by a a list of numbers'})

  const result = mode(nums.split(','))

  Array.isArray(result) === false && Number.isFinite(result) === false? res.status(400).json({"ERROR 400": result}) : res.json({
    operation: 'mode',
    submitted_nums: nums.split(',').map(n => Number(n)),
    output: result
  })
})

//route to get all 3 util functions share the same beginning code to detect errors, so only one of the results is needed to trigger a 404 page
app.get('/all', (req, res) => {

  const {nums} = req.query
  if (!nums) res.status(400).json({"ERROR 400": 'You must have the nums query followed by a a list of numbers'})

  const result = mean(nums.split(','))
  const result2 = median(nums.split(','))
  const result3 = mode(nums.split(','))

  Number.isFinite(result) === false? res.status(400).json({"ERROR 400": result}) : res.json({
    operation: 'all',
    submitted_nums: nums.split(',').map(n => Number(n)),
    output: {
        mean: result,
        median: result2,
        mode: result3
    }
  })
})

app.use((req,res) => {

    res.status(404).json({"ERROR 404": 'nonexistent route. Please use /mean, /median, or /mode'})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})