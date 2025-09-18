let {Router}=require('express')
let {createNote, singleNote, update, deleteNote}=require('../controller/noteController')
let {allNote}=require('../controller/noteController')
let router=Router()

router.post('/noteapp',createNote)
router.get('/noteapp',allNote)
router.get('/noteapp/:id',singleNote)
router.put('/noteapp/:id',update)
router.delete('/noteapp/:id',deleteNote)

module.exports=router;