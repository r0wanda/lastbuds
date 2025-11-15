import ip from 'ip';
import express from 'express';
import { home, redirect } from './pages.js';

export default class Server {
    readonly ip: string;
    readonly port: number;
    _app: ReturnType<typeof express>;
    constructor(port = 8080) {
        this.port = port;
        this.ip = ip.address();
        this._app = express();
        this._route();
    }
    _route() {
        this._app.get('/', (req, res) => {
            res.type('html');
            res.send()
        })
    }
}