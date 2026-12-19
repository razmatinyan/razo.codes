import { handleContact } from '../../worker/contact'

export default defineEventHandler(event => handleContact(toWebRequest(event), {
	RESEND_API_KEY: process.env.RESEND_API_KEY,
}, { verifyHuman: false }))
