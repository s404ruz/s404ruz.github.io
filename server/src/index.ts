import { cleanup, logout, requireUser, startLogin, telegramWebhook, verifyLogin } from './auth';
import { bankCounts, syncBank } from './bank';
import * as exam from './exam';
import { cancelClaim, claim, lookupGroup, me } from './student';
import * as teacher from './teacher';
import { ApiError, type Env } from './util';

async function route(req: Request, env: Env): Promise<unknown> {
  const path = new URL(req.url).pathname;
  const key = `${req.method} ${path.replace(/\/\d+(?=\/|$)/g, '/:id')}`;
  const id = Number(path.match(/\/(\d+)(?=\/|$)/)?.[1]);

  if (key === 'POST /auth/start') return startLogin(env);
  if (key === 'POST /auth/verify') return verifyLogin(req, env);

  // Test ichida talabani testning o'z tokeni taniydi: telefonsiz kirgan talabada sayt hisobi yo'q
  switch (key) {
    case 'POST /exam/enter': return exam.enterExam(req, env);
    case 'GET /exam': return exam.examFull(req, env);
    case 'GET /exam/state': return exam.examState(req, env);
    case 'POST /exam/answer': return exam.saveAnswer(req, env);
    case 'POST /exam/submit': return exam.submitExam(req, env);
  }

  const user = await requireUser(req, env);
  switch (key) {
    case 'GET /me': return me(user, env);
    case 'POST /auth/logout': return logout(user, env);
    case 'POST /join/lookup': return lookupGroup(req, env);
    case 'POST /join/claim': return claim(req, user, env);
    case 'POST /exam/join': return exam.joinExam(req, user, env);
    case 'DELETE /links/:id': return cancelClaim(id, user, env);
  }

  if (path.startsWith('/teacher/')) {
    if (!user.teacher) throw new ApiError(403, "Bu bo'lim faqat o'qituvchi uchun.");
    switch (key) {
      case 'GET /teacher/groups': return teacher.listGroups(env);
      case 'POST /teacher/groups': return teacher.createGroup(req, env);
      case 'GET /teacher/groups/:id': return teacher.getGroup(id, env);
      case 'PATCH /teacher/groups/:id': return teacher.updateGroup(id, req, env);
      case 'POST /teacher/groups/:id/students': return teacher.addStudents(id, req, env);
      case 'POST /teacher/groups/:id/approve-all': return teacher.approveAll(id, env);
      case 'PATCH /teacher/students/:id': return teacher.renameStudent(id, req, env);
      case 'DELETE /teacher/students/:id': return teacher.deleteStudent(id, env);
      case 'POST /teacher/links/:id/approve': return teacher.approveLink(id, env);
      case 'DELETE /teacher/links/:id': return teacher.removeLink(id, env);
      case 'GET /teacher/bank': return bankCounts(env);
      case 'POST /teacher/bank/sync': return syncBank(req, env);
      case 'GET /teacher/exams': return exam.listExams(env);
      case 'POST /teacher/exams': return exam.createExam(req, env);
      case 'GET /teacher/exams/:id': return exam.getExam(id, env);
      case 'DELETE /teacher/exams/:id': return exam.deleteExam(id, env);
      case 'POST /teacher/exams/:id/start': return exam.startExam(id, env);
      case 'POST /teacher/exams/:id/extend': return exam.extendExam(id, req, env);
      case 'POST /teacher/exams/:id/finish': return exam.finishExam(id, env);
      case 'POST /teacher/exams/:id/pass': return exam.issuePass(id, req, env);
      case 'POST /teacher/attempts/:id/reopen': return exam.reopenAttempt(id, env);
    }
  }
  throw new ApiError(404, "Bunday manzil yo'q.");
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === 'POST' && new URL(req.url).pathname === '/telegram/webhook') return telegramWebhook(req, env);

    const origin = req.headers.get('Origin') ?? '';
    const headers: Record<string, string> = { Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (env.ALLOWED_ORIGINS.split(',').includes(origin)) {
      headers['Access-Control-Allow-Origin'] = origin;
      headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
      headers['Access-Control-Allow-Methods'] = 'GET, POST, PATCH, DELETE';
      headers['Access-Control-Max-Age'] = '86400';
    }
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });

    try {
      const ip = req.headers.get('CF-Connecting-IP') ?? 'local';
      if (env.LIMITER && !(await env.LIMITER.limit({ key: ip })).success) {
        throw new ApiError(429, "So'rovlar juda ko'p. Bir daqiqadan keyin urinib ko'ring.");
      }
      return Response.json(await route(req, env), { headers });
    } catch (err) {
      if (err instanceof ApiError) return Response.json({ error: err.message }, { status: err.status, headers });
      console.error(err);
      return Response.json({ error: "Serverda xatolik. Birozdan keyin urinib ko'ring." }, { status: 500, headers });
    }
  },

  async scheduled(_event: ScheduledController, env: Env) {
    await cleanup(env);
  },
};
