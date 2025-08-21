import { MessageSquare } from 'lucide-react'
import NodeButton from '../../nodeButton'

const TextButtonNode = () => {
	return (
		<NodeButton>
			<MessageSquare />
			<span>Message</span>
		</NodeButton>
	)
}

export default TextButtonNode
