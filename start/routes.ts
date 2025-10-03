/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

import type {HttpContext} from "@adonisjs/core/http"
import app from '@adonisjs/core/services/app'

router.on('/').render('pages/home').as('home')

router.get("movies",({view}:HttpContext)=>{

    return view.render('pages/movie/movies',{name:'doe'})

}).as('movies.index')

router.get("movies/:name/:age",({params}:HttpContext)=>{


    return "";


}).as('movies.show').where("name",/[a-zA-Z]+/).where("age",/\d+/)


router.get("/mysocket",({view})=>{

    
    const socket = new WebSocket('ws://localhost:8080');
    
    socket.addEventListener("open",()=>{
        socket.send("salut")
    })

    return view.render('pages/mysocket')
})