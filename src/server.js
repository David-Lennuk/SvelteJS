import sirv from 'sirv';
import polka from 'polka';
import compression from 'compression';
import bodyParser from 'body-parser';
import session from 'express-session';
import FileStore from 'session-file-store';
import * as sapper from '@sapper/server';

const { PORT, NODE_ENV } = process.env;
const dev = NODE_ENV === 'development';
const SessionStore = FileStore(session);

polka()
    .use(
        compression({ threshold: 0 }),
        bodyParser.json(),
        session({
            store: new SessionStore({}),
            secret: 'change-this-secret',
            resave: false,
            saveUninitialized: false,
            cookie: { maxAge: 24 * 60 * 60 * 1000 }
        }),
        sirv('static', { dev }),
        sapper.middleware({
            session: req => ({ token: req.session && req.session.token })
        })
    )
    .listen(PORT, err => {
        if (err) console.log('error', err);
    });
