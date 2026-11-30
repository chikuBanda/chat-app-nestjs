import { HttpService } from '@nestjs/axios';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AxiosResponse } from 'axios';
import { Observable, map } from 'rxjs';

@Injectable()
export class ChatService {
    constructor (private readonly httpService: HttpService) {}

    fetchIceServers(): Observable<AxiosResponse<IceServer[]>> {
        // TURN credentials come from Metered. The domain and API key are read from the
        // environment (see .env.example) so they are never committed.
        const domain = process.env.METERED_DOMAIN
        const apiKey = process.env.METERED_API_KEY
        if (!domain || !apiKey) {
            throw new InternalServerErrorException('TURN credentials are not configured')
        }
        return this.httpService.get(`https://${domain}/api/v1/turn/credentials`, { params: { apiKey } })
                    .pipe(
                        map(response => response.data)
                    )
    }
}

interface IceServer {
    urls: string,
    username?: string,
    credential?: string
}