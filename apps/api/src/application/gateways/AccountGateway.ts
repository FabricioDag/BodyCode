export interface AccountGateway {
    delete(userId: string): Promise<void>;
}