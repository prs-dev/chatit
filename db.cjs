const path = require('path')
const fs = require('fs')

const filePath = path.join(__dirname, "db.json")

const dbExists = () => {
    return fs.existsSync(filePath)
}

const readDb = () => {
    try {
        if(dbExists()) {
            const chats = fs.readFileSync(filePath)
            if(chats) {
                const data = JSON.parse(chats)
                return data
            }
            // return chats
        }
        fs.writeFileSync(filePath, JSON.stringify([]), 'utf-8')
        return []
    } catch (error) {
        console.log("error in reading db", error)
    }
}

const writeDb = (body) => {
    try {
        if (body) {
            fs.writeFileSync(filePath, JSON.stringify(body), 'utf-8')
            return true
        }
        // fs.writeFileSync(filePath, [])
    } catch (error) {
        console.log('error in writing file', error)
    }
}

module.exports = {
    readDb,
    writeDb
}
// console.log(dbExists())