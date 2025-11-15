import Api from './Api.js';
import { OAuth } from 'oauth'

export default class Mack extends Api {
    auth: OAuth;
    constructor() {
        super('https://api.audiomack.com/v1');
        this.auth = new OAuth(
            this.url('request_token'),
            this.url('access_token'),
            'thirdpartyoauth',
            '5eb6aa218ede2ac8fd6469ef95dc0592',
            '1.0A',
            null,
            'HMAC-SHA1'
        );
        console.log(this.auth)
    }
    async login() {
    }
}