import { MessageType, Mimetype } from "@adiwajshing/baileys";
import MessageHandler from "../../Handlers/MessageHandler";
import BaseCommand from "../../lib/BaseCommand";
import WAClient from "../../lib/WAClient";
import { ISimplifiedMessage } from "../../typings";

export default class Command extends BaseCommand {
    constructor(client: WAClient, handler: MessageHandler) {
        super(client, handler, {
            command: 'rias',
            description: `Get rias bot link and tutotial`,
            aliases: ['rias'],
            category: 'general',
            usage: `${client.config.prefix}rias`,
            baseXp: 50
        })
    }

    run = async (M: ISimplifiedMessage): Promise<void> => {
		const chitoge =
			"http://surl.li/auhdm";
		return void this.client.sendMessage(
			M.from,
			{ url: chitoge },
			MessageType.video,
			{
				quoted: M.WAMessage,
				mimetype: Mimetype.gif,
				caption: `🌟 *Rias* 🌟\n\n🍀 *Description: A WhatsApp Bot With Rich Anime Features.*\n\n🌐 *URL: https://github.com/VaseemStarkJr3000/Ruin-princess* \n\n 📒 *Guide: https://github.com/ShineiIchijo/Chitoge-Guides* \n`,
			}
		);
	};
}
