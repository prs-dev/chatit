import path from "path"
import fs from 'fs'

const dbExists = () => {
    return fs.existsSync(path.join(__dirname, "db.json"))
}

const readDb = () => {

}

const writeDb = () => {

}