const movies = [
  {
    title: 'pilgrim progress',
    score: 98
  },
  {
    title: 'ten commandments',

    score: 99
  },
  {
    title: 'crucifixion of Jesus',


    score: 100

}
]

movies.forEach(function (movie){
    console.log(`${movie.title} - ${movie.score}/100`)
  }
)