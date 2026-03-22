import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
	constructor() {
		const connectionString = process.env.DATABASE_URL;

		if (!connectionString) {
			throw new Error('DATABASE_URL is not defined. Set it in your environment before starting the app.');
		}

		const adapter = new PrismaMariaDb(connectionString);
		super({ adapter });
	}

	async onModuleInit() {
		await this.$connect();
	}
}
