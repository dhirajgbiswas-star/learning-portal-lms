/**
 * Optional Socket.IO server for real-time course chat.
 * ChatBox uses polling until this server is enabled.
 */

// --- Uncomment after `npm i socket.io` -------------------------------------
// import { createServer } from "http";
// import { Server } from "socket.io";
//
// const PORT = Number(process.env.SOCKET_PORT || 4000);
// const httpServer = createServer();
// const io = new Server(httpServer, {
//   cors: { origin: process.env.NEXT_PUBLIC_APP_URL || "*" },
// });
//
// io.on("connection", (socket) => {
//   socket.on("room:join", (courseId: string) => socket.join(courseId));
//   socket.on(
//     "chat:send",
//     (msg: { courseId: string; body: string; sender: unknown }) => {
//       // Broadcast to everyone in the course room. Persist via /api/chat from
//       // the client (or call your DB here with an auth check).
//       io.to(msg.courseId).emit("chat:new", { ...msg, createdAt: new Date() });
//     }
//   );
// });
//
// httpServer.listen(PORT, () => {
//   console.log(`Socket.IO chat server listening on :${PORT}`);
// });

export {};
