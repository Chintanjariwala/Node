const fs = require('fs')
const chalk = require('chalk')

const error = chalk.red.inverse
const success = chalk.green.inverse

const addNote = (title, body) => {
    const notes = loadNotes()
    const dublicateNotes = notes.find((note) => note.title === title)

    if (!dublicateNotes) {
        notes.push({
            title: title,
            body: body
        })

        saveNotes(notes)
        console.log(success('New note added!'))
    } else {
        console.log(error('Note title taken!'))
    }
}

const removeNote = (title) => {
    const notes = loadNotes()
    const noteToKeep = notes.filter((note) => note.title !== title)

    if (notes.length > noteToKeep.length) {
        saveNotes(noteToKeep)
        console.log(success('Note removed!'))
    } else {
        console.log(error('Title not present.'))
    }

}

const listNotes = () => {
    console.log(chalk.inverse('Your notes'))

    const notes = loadNotes()

    notes.forEach(note => console.log(note.title));
}

const readNote = (title) => {
    const notes = loadNotes()
    const findNote = notes.find((note) => note.title === title)

    if (findNote) {
        console.log(chalk.inverse(findNote.title))
        console.log(findNote.body)
    } else {
        console.log(error('No note found.'))
    }
}

const saveNotes = (notes) => {
    const dataJSON = JSON.stringify(notes)
    fs.writeFileSync('notes.json', dataJSON)
}

const loadNotes = () => {
    try {
        const dataBuffer = fs.readFileSync('notes.json')
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    } catch (e) {
        return []
    }
}

module.exports = {
    addNote: addNote,
    removeNote: removeNote,
    listNotes: listNotes,
    readNote: readNote
}