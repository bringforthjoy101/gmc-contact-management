// Contact Management System
// Uses: Doubly Linked List, Hash Table (Map), Naive Substring Search

const readline = require('readline')

// ==========================================
// CLASS DEFINITIONS
// ==========================================

class Contact {
	constructor(name, phone) {
		this.name = name
		this.phone = phone
	}

	toString() {
		return `${this.name} - ${this.phone}`
	}
}

class Node {
	constructor(contact) {
		this.contact = contact
		this.prev = null
		this.next = null
	}
}

class DoublyLinkedList {
	constructor() {
		this.head = null
		this.tail = null
	}

	append(contact) {
		const newNode = new Node(contact)
		if (this.head === null) {
			this.head = newNode
			this.tail = newNode
		} else {
			newNode.prev = this.tail
			this.tail.next = newNode
			this.tail = newNode
		}
	}

	displayForward() {
		if (this.head === null) {
			console.log('No contacts to display.')
			return
		}
		console.log('\n--- Contacts (Forward) ---')
		let current = this.head
		while (current) {
			console.log(current.contact.toString())
			current = current.next
		}
	}

	displayBackward() {
		if (this.tail === null) {
			console.log('No contacts to display.')
			return
		}
		console.log('\n--- Contacts (Backward) ---')
		let current = this.tail
		while (current) {
			console.log(current.contact.toString())
			current = current.prev
		}
	}
}

// Naive substring search (case-insensitive)
function naiveSubstringSearch(text, pattern) {
	const textLower = text.toLowerCase()
	const patternLower = pattern.toLowerCase()
	const n = textLower.length
	const m = patternLower.length

	for (let i = 0; i <= n - m; i++) {
		if (textLower.substring(i, i + m) === patternLower) {
			return true
		}
	}
	return false
}

class ContactManager {
	constructor() {
		this.linkedList = new DoublyLinkedList()
		this.hashTable = {} // plain object as hash table: name -> Contact
	}

	addContact(name, phone) {
		const contact = new Contact(name, phone)
		this.linkedList.append(contact) // same object reference in both structures
		this.hashTable[name] = contact
		console.log('Contact added.')
	}

	searchByKeyword(keyword) {
		const results = []
		let current = this.linkedList.head
		while (current) {
			if (naiveSubstringSearch(current.contact.name, keyword)) {
				results.push(current.contact)
			}
			current = current.next
		}
		if (results.length > 0) {
			results.forEach((contact) => {
				console.log(`Match found: ${contact}`)
			})
		} else {
			console.log('No matches found.')
		}
	}

	searchByName(name) {
		const contact = this.hashTable[name]
		if (contact) {
			console.log(`Found: ${contact}`)
		} else {
			console.log(`No contact found with name '${name}'.`)
		}
	}

	displayForward() {
		this.linkedList.displayForward()
	}

	displayBackward() {
		this.linkedList.displayBackward()
	}
}

// ==========================================
// TEXT MENU
// ==========================================

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
})

const manager = new ContactManager()

function showMenu() {
	console.log('\n1. Add Contact')
	console.log('2. Search by Keyword')
	console.log('3. Search by Exact Name')
	console.log('4. View All (Forward)')
	console.log('5. View All (Backward)')
	console.log('6. Exit')

	rl.question('\nEnter option: ', (option) => {
		switch (option) {
			case '1':
				rl.question('Name: ', (name) => {
					rl.question('Phone: ', (phone) => {
						manager.addContact(name, phone)
						showMenu()
					})
				})
				break
			case '2':
				rl.question('Search keyword: ', (keyword) => {
					manager.searchByKeyword(keyword)
					showMenu()
				})
				break
			case '3':
				rl.question('Enter exact name: ', (name) => {
					manager.searchByName(name)
					showMenu()
				})
				break
			case '4':
				manager.displayForward()
				showMenu()
				break
			case '5':
				manager.displayBackward()
				showMenu()
				break
			case '6':
				console.log('Goodbye!')
				rl.close()
				break
			default:
				console.log('Invalid option. Please try again.')
				showMenu()
		}
	})
}

showMenu()
