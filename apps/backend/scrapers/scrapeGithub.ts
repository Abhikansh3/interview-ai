
import axios from "axios"
import { HttpsProxyAgent } from "https-proxy-agent"

function getHttpsAgent() {
    const proxy = process.env.PROXY_URL
    if (!proxy) return undefined
    try {
        return new HttpsProxyAgent(proxy)
    } catch (e) {
        console.warn("Invalid PROXY_URL, ignoring proxy", e)
        return undefined
    }
}

export async function scrapeGithub(username:string) {
    const httpsAgent = getHttpsAgent()
    const url = `https://api.github.com/users/${username}/repos`
    const res = await axios.get(url, httpsAgent ? { httpsAgent } : undefined)
    return res.data.map((x:any) => ({
        description: x.description,
        name: x.name,
        full_name: x.full_name,
        starcount: x.stargazers_count
    }))
}
