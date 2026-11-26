import { BadRequestException, IUser, NotFoundException } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { userModel } from "../../database/model/user.model";
import { FollowParamsDTO } from "./DTO/followParams.dto";
import { GetUserDTO } from "./DTO/getUser.dto";
import { PriacyControlDTO } from "./DTO/priacyControl.dto";
import { SearchDTO } from "./DTO/search.dto";
import { UpdateUserDTO } from "./DTO/updateUser.dto";

class UserService {
    private readonly dbUser: DatabaseRepo<IUser>
    constructor() {
        this.dbUser = new DatabaseRepo<IUser>(userModel)
    }

    async getProfile(user: IUser) {
        return { data: user }
    }

    async follow(user: IUser, params: FollowParamsDTO) {
        let { id } = params
        let userFollow = await this.dbUser.exists({ filter: { id } })
        if (user.followers?.includes(userFollow.id)) throw new BadRequestException({ message: "You Already Follow him" })
        if (user.blocked?.includes(userFollow.id)) throw new BadRequestException({ message: "Erorr , You Block him" })
        userFollow.followers?.push(String(user._id))
        userFollow.followersCount = (userFollow.followersCount ?? 0) + 1
        await userFollow.save()
        return { message: "You Follow him Successfily" }
    }

    async unfollow(user: IUser, params: FollowParamsDTO) {
        let { id } = params
        let userFollow = await this.dbUser.exists({ filter: { id } })
        if (!user.followers?.includes(userFollow.id)) throw new BadRequestException({ message: "You Already Follow him" })
        userFollow.followers?.filter((ele) => ele !== String(userFollow._id))
        userFollow.followersCount = (userFollow.followersCount ?? 0) - 1
        await userFollow.save()
        return { message: "You Unfollow him Successfily" }
    }

    async search(user: IUser, query: SearchDTO) {
        let users = await this.dbUser.findAll({
            filter: {
                id: { $ne: user._id },
                name: {
                    $regex: query.name.trim(),
                    $options: "i"
                },
            }, limit: Number(query.limit), select: "name  profileImage  bio"
        })
        if (users.length <= 0) throw new NotFoundException({ message: "Not Found" })
        return { data: users }
    }

    async getUser(params: GetUserDTO) {
        let { id } = params
        let user = await this.dbUser.exists({ filter: { id } })
        return { data: user.toJSON() }
    }

    async updateUser(user: IUser, body: UpdateUserDTO) {
        let data = await this.dbUser.updateOne({ filter: { id: user._id }, data: { $set: body } })
        return { data: data?.toJSON() }
    }

    async priacyControl(user: IUser, body: PriacyControlDTO) {
        if (user.privacyAccount === body.priacyControl) throw new BadRequestException({ message: `Privacy Account Already ${body.priacyControl}` })
        user.privacyAccount = body.priacyControl
        let data = await this.dbUser.updateOne({ filter: { id: user._id }, data: { privacyAccount: body.priacyControl } })
        return { data: data?.toJSON() }
    }
}


export default new UserService()