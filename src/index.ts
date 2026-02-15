import { app } from "./server";
import {env} from '../env.ts'

app.listen(env.PORT, () => {
    console.log(`Server is running on ${env.PORT}`)
})