import express from "express";
import cors from "cors"
import { PreInterviewBody } from "./types";
import { scrapeGithub } from "./scrapers/scrapeGithub";
const app = express()
app.use(express.json())
app.use(cors())
app.post("/api/v1/pre-interview" , async(req,res) =>{
    const parsed = PreInterviewBody.safeParse(req.body)

    if(!parsed.success){
        res.status(400).json({
            message:"Incorrect body",
            errors: parsed.error?.format?.()
        });
        return
    }

    const data = parsed.data
    const githubUrl = data.github.endsWith("/") ? data.github.slice(0,-1) : data.github
    const githubUsername = githubUrl.split("/").pop();

    if(!githubUsername){
        res.status(400).json({ message: "Invalid github URL" })
        return
    }

    try{
        const githubData = await scrapeGithub(githubUsername);
        res.json({
            github:githubData
        })
    } catch (e) {
        console.error("Error scraping GitHub:", e)
        res.status(502).json({ message: "Failed to fetch GitHub data", error: String(e) })
    }

})


app.listen(3001, () => console.log("backend listening on http://localhost:3001"))