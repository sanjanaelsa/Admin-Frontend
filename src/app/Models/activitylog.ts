export class Activitylog {
    private adminUsersId: number;
    private loggable: string;
    private loggableId: number;
    private actionType: string;
    private message: string;
    private createdAt: string;

    constructor(
        adminUsersId: number,
        loggable: string,
        loggableId: number,
        actionType: string,
        message: string,
        createdAt: string
    ) {
        this.adminUsersId = adminUsersId;
        this.loggable = loggable;
        this.loggableId = loggableId;
        this.actionType = actionType;
        this.message = message;
        this.createdAt = createdAt;
    }
}
