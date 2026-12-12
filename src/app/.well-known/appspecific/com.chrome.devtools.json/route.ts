/*
  Chrome DevTools asks every local site for this file to offer "Automatic
  Workspace Folders". Answering it removes the 404 from the dev terminal.
  In development it points DevTools at this project folder; in production it
  returns an empty object so no local path is ever published.
*/

const WORKSPACE_UUID = "6f0d6b3e-2c1a-4f7e-9a51-8d3c2b7e4f10";

export function GET() {
  if (process.env.NODE_ENV !== "development") return Response.json({});
  return Response.json({
    workspace: { root: process.cwd().replace(/\\/g, "/"), uuid: WORKSPACE_UUID },
  });
}
