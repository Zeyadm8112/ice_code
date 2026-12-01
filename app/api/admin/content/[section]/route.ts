// The local admin was retired: content is edited in the Project Manager (Website > Site content).
const gone = () => Response.json({ error: "Moved to the Project Manager." }, { status: 410 })

export const GET = gone
export const POST = gone
export const PUT = gone
export const PATCH = gone
export const DELETE = gone
