import got from 'got';

export default class Api {
    readonly endpoint: string;
    constructor(ep: string) {
        this.endpoint = ep;
    }
    url(method: string, query: Record<string, any> = {}) {
        const url = new URL(method, this.endpoint);
        for (const key in query) {
            url.searchParams.set(key, query[key].toString());
        }
        return url.href;
    }
    get(method: string, query: Record<string, any> = {}) {
        return got(this.url(method, query));
    }
    post(method: string, body: any, query: Record<string, any> = {}) {
        return got.post(this.url(method, query), {
            body
        });
    }
}