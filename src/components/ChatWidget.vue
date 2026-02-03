<template>
  <!-- Bouton flottant pour ouvrir le chat -->
  <button
    v-if="!isOpen"
    @click="openChat"
    class="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#F2DA46] hover:bg-[#e6c93d] rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
    aria-label="Ouvrir le chat"
  >
    <svg class="w-6 h-6 text-[#030C5B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
    <span v-if="hasNewMessage" class="absolute top-0 right-0 w-3 h-3 bg-[#030C5B] rounded-full animate-pulse"></span>
  </button>

  <!-- Fenêtre de chat -->
  <div
    v-if="isOpen"
    class="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 z-50 w-[calc(100%-2rem)] max-w-[380px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300"
    :class="{ 'animate-slide-up': isOpen }"
  >
    <!-- En-tête du chat -->
    <div class="bg-[#030C5B] text-white p-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <div>
          <h3 class="font-bold text-base">Support DELCOM</h3>
          <p class="text-xs opacity-90">En ligne maintenant</p>
        </div>
      </div>
      <button
        @click="closeChat"
        class="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition-colors"
        aria-label="Fermer le chat"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Zone de messages -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
      <!-- Message de bienvenue automatique -->
      <div v-if="messages.length === 0" class="space-y-4">
        <div class="flex items-start gap-2">
          <div class="w-8 h-8 bg-[#F2DA46] rounded-full flex items-center justify-center flex-shrink-0">
            <span class="text-[#030C5B] text-xs font-bold">D</span>
          </div>
          <div class="flex-1">
            <div class=" rounded-lg p-4 shadow-sm">
              <p class="text-sm text-gray-800 leading-relaxed">
                <span v-html="displayedWelcomeText"></span><span v-if="isTypingWelcome" class="animate-pulse">|</span>
              </p>
            </div>
            <p class="text-xs text-gray-500 mt-1">Il y a quelques instants</p>
          </div>
        </div>

        <!-- Suggestions de questions rapides -->
        <div v-if="welcomeComplete" class="space-y-3">
          <div class="rounded">
            <button
              v-for="(suggestion, index) in visibleSuggestions"
              :key="index"
              @click="sendQuickMessage(suggestion)"
              class="w-full text-left hover:bg-gray-50 px-4 py-3 text-sm font-normal text-gray-700 hover:text-[#030C5B] transition-colors duration-200 flex items-center gap-3 last:border-b-0 animate-fade-in"
              :style="{ animationDelay: `${index * 200}ms` }"
            >
              <svg class="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>{{ suggestion.question }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <div
        v-for="(message, index) in messages"
        :key="index"
        class="flex items-start gap-2"
        :class="{ 'flex-row-reverse': message.isUser }"
      >
        <div
          v-if="!message.isUser"
          class="w-8 h-8 bg-[#F2DA46] rounded-full flex items-center justify-center flex-shrink-0"
        >
          <span class="text-[#030C5B] text-xs font-bold">D</span>
        </div>
        <div class="flex-1" :class="{ 'flex flex-col items-end': message.isUser }">
          <div
            class="rounded-lg p-3 max-w-[80%]"
            :class="message.isUser ? 'bg-[#030C5B] text-white' : 'bg-white text-gray-800'"
          >
            <p v-if="message.isUser" class="text-sm whitespace-pre-wrap leading-relaxed">{{ message.text }}</p>
            <p v-else class="text-sm whitespace-pre-wrap leading-relaxed">
              <span v-html="message.displayedText || message.text"></span><span v-if="message.isTyping" class="animate-pulse">|</span>
            </p>
            
            <!-- Réseaux sociaux après certaines réponses -->
            <div v-if="!message.isUser && message.showSocials && !message.isTyping" class="mt-4 pt-4 border-t border-gray-200">
              <p class="text-xs text-gray-600 mb-3 font-medium">Contactez-nous sur nos réseaux sociaux</p>
              <div class="flex gap-3">
                <a 
                  href="https://www.facebook.com/delcomBj/?locale=fr_FR" 
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-9 h-9 bg-gray-100 hover:bg-[#1877F2] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  title="Facebook"
                >
                  <svg class="w-5 h-5 text-gray-600 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/delcomgroup/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-9 h-9 bg-gray-100 hover:bg-gradient-to-r hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#FCB045] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  title="Instagram"
                >
                  <svg class="w-5 h-5 text-gray-600 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/company/delcomgroup/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-9 h-9 bg-gray-100 hover:bg-[#0077B5] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  title="LinkedIn"
                >
                  <svg class="w-5 h-5 text-gray-600 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <p class="text-xs text-gray-500 mt-1">{{ message.time }}</p>
        </div>
      </div>

      <!-- Indicateur de frappe -->
      <div v-if="isTyping" class="flex items-start gap-2">
        <div class="w-8 h-8 bg-[#F2DA46] rounded-full flex items-center justify-center flex-shrink-0">
          <span class="text-[#030C5B] text-xs font-bold">D</span>
        </div>
        <div class="bg-white rounded-lg p-3 shadow-sm border-l-4 border-[#F2DA46]">
          <div class="flex gap-1">
            <span class="w-2 h-2 bg-[#F2DA46] rounded-full animate-bounce" style="animation-delay: 0s"></span>
            <span class="w-2 h-2 bg-[#F2DA46] rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
            <span class="w-2 h-2 bg-[#F2DA46] rounded-full animate-bounce" style="animation-delay: 0.4s"></span>
          </div>
        </div>
      </div>

      <!-- Bouton pour revenir aux questions -->
      <div v-if="messages.length > 0 && !isTyping && !showSuggestions" class="mt-4">
        <button
          @click="showSuggestions = true"
          class="w-full bg-white hover:bg-gray-50 border border-gray-200 hover:border-[#030C5B] rounded px-4 py-3 text-sm font-normal text-gray-700 hover:text-[#030C5B] transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Voir d'autres questions</span>
        </button>
      </div>

      <!-- Suggestions de questions (réaffichage après réponse) -->
      <div v-if="showSuggestions && messages.length > 0 && !isTyping" class="mt-4 space-y-3">
        <p class="text-xs text-gray-600 font-semibold uppercase tracking-wide">Autres questions :</p>
        <div class="bg-white border border-gray-200 rounded">
          <button
            v-for="(suggestion, index) in quickSuggestions"
            :key="index"
            @click="sendQuickMessage(suggestion)"
            class="w-full text-left bg-white hover:bg-gray-50 px-4 py-3 text-sm font-normal text-gray-700 hover:text-[#030C5B] transition-colors duration-200 flex items-center gap-3 border-b border-gray-200 last:border-b-0"
          >
            <svg class="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>{{ suggestion.question }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Zone de saisie -->
    <div class="border-t border-gray-200 p-4 bg-white">
      <form @submit.prevent="sendMessage" class="flex gap-2">
        <input
          v-model="inputMessage"
          type="text"
          placeholder="Tapez votre message..."
          class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F2DA46] focus:border-[#F2DA46] text-sm"
          :disabled="isTyping || isBotTyping"
        />
        <button
          type="submit"
          :disabled="!inputMessage.trim() || isTyping || isBotTyping"
          class="w-10 h-10 bg-[#F2DA46] hover:bg-[#e6c93d] text-[#030C5B] rounded-lg flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'

const isOpen = ref(false)
const hasNewMessage = ref(false)
const inputMessage = ref('')
const messages = ref([])
const isTyping = ref(false)
const messagesContainer = ref(null)
const showSuggestions = ref(true)

// Vérifier si un message est en train d'être écrit
const isBotTyping = computed(() => {
  return messages.value.some(message => !message.isUser && message.isTyping)
})

// Variables pour l'effet de frappe du message de bienvenue
const welcomeText = 'Bonjour et bienvenue sur le site de <span class="font-bold text-[#030C5B]">DELCOM Group</span> ! 👋\n\nJe suis votre assistant virtuel et je suis là pour répondre à toutes vos questions. Comment puis-je vous aider aujourd\'hui ?'
const displayedWelcomeText = ref('')
const isTypingWelcome = ref(false)
const welcomeComplete = ref(false)
const visibleSuggestions = ref([])

const quickSuggestions = [
  { 
    question: 'Quels sont vos services ?', 
    key: 'service'
  },
  { 
    question: 'Comment obtenir un devis ?', 
    key: 'devis'
  },
  { 
    question: 'Quelles sont vos formations disponibles ?', 
    key: 'formation'
  },
  { 
    question: 'Comment vous contacter ?', 
    key: 'contact'
  },
  { 
    question: 'Informations sur RNI/CEM', 
    key: 'rni'
  },
  { 
    question: 'Votre expertise', 
    key: 'expertise'
  }
]

// Base de connaissances pour les réponses automatiques
const knowledgeBase = {
  'service': {
    keywords: ['service', 'services', 'offre', 'offres', 'que faites-vous', 'que faites vous', 'proposez'],
    response: 'DELCOM Group propose plusieurs services :\n\n• Mesures et audits des rayonnements électromagnétiques (RNI/CEM)\n• Réseaux informatiques et télécommunications\n• Déploiement de la fibre optique\n• Formation pratique aux métiers du numérique\n\nSouhaitez-vous plus de détails sur un service spécifique ?',
    showSocials: true
  },
  'devis': {
    keywords: ['devis', 'prix', 'tarif', 'tarification', 'coût', 'combien'],
    response: 'Pour obtenir un devis personnalisé, vous pouvez :\n\n1. Cliquer sur le bouton "Demandez un devis" dans le menu\n2. Remplir le formulaire de contact en bas de page\n3. Nous appeler au +229 9113 4880\n4. Envoyer un email à infos@delcom-tech.com\n\nNotre équipe vous répondra dans les plus brefs délais !',
    showSocials: true
  },
  'formation': {
    keywords: ['formation', 'formations', 'former', 'apprendre', 'cours', 'certification'],
    response: 'Nous proposons plusieurs formations :\n\n• Réseaux (Cisco NetAcad)\n• Fibre optique (théorie + pratique)\n• Formation pratique aux métiers du numérique\n\nNos formations sont certifiées et incluent une partie pratique. Voulez-vous plus d\'informations sur une formation spécifique ?',
    showSocials: true
  },
  'contact': {
    keywords: ['contact', 'contacter', 'email', 'téléphone', 'tel', 'adresse', 'localisation'],
    response: 'Vous pouvez nous contacter :\n\n📍 Adresse : Ouédo, Cité Béthel GCITT, Villa 24k, Abomey-Calavi\n📧 Email : infos@delcom-tech.com\n📞 Téléphone : +229 9113 4880\n\nNous sommes disponibles du lundi au vendredi de 8h à 18h.'
  },
  'rni': {
    keywords: ['rni', 'cem', 'rayonnement', 'électromagnétique', 'onde', 'exposition'],
    response: 'Nos services RNI/CEM incluent :\n\n• Mesures des rayonnements non ionisants\n• Audits de conformité électromagnétique\n• Évaluation des expositions aux ondes\n• Conseils en conformité réglementaire\n\nNous sommes agréés ARCEP et MTFP. Souhaitez-vous un audit pour votre entreprise ?',
    showSocials: true
  },
  'expertise': {
    keywords: ['expertise', 'spécialité', 'domaine', 'secteur'],
    response: 'Notre expertise couvre :\n\n• RNI & CEM / EMF & EM Compliance\n• QoS mobile / Mobile QoS\n• IoT appliqué / Applied IoT\n\nNous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d\'infrastructures numériques.',
    showSocials: true
  },
  'default': {
    response: 'Merci pour votre message ! Pour obtenir une réponse plus précise, vous pouvez :\n\n• Consulter notre page "À propos"\n• Parcourir nos services\n• Nous contacter directement via le formulaire ou par téléphone\n\nY a-t-il un sujet spécifique sur lequel je peux vous aider ?'
  }
}

function typeWriter(text, callback) {
  displayedWelcomeText.value = ''
  isTypingWelcome.value = true
  let index = 0
  
  const type = () => {
    if (index < text.length) {
      // Gérer les balises HTML
      if (text[index] === '<') {
        // Trouver la fin de la balise
        const tagEnd = text.indexOf('>', index)
        if (tagEnd !== -1) {
          displayedWelcomeText.value += text.substring(index, tagEnd + 1)
          index = tagEnd + 1
        } else {
          displayedWelcomeText.value += text[index]
          index++
        }
      } else {
        displayedWelcomeText.value += text[index]
        index++
      }
      
      setTimeout(type, 30) // Vitesse de frappe (30ms par caractère)
    } else {
      isTypingWelcome.value = false
      if (callback) callback()
    }
  }
  
  type()
}

function typeWriterResponse(text, messageIndex, callback) {
  if (!messages.value[messageIndex]) return
  
  messages.value[messageIndex].displayedText = ''
  messages.value[messageIndex].isTyping = true
  let index = 0
  
  const type = () => {
    if (index < text.length && messages.value[messageIndex]) {
      // Gérer les sauts de ligne
      if (text[index] === '\n') {
        messages.value[messageIndex].displayedText += '<br>'
        index++
      } else {
        messages.value[messageIndex].displayedText += text[index]
        index++
      }
      
      scrollToBottom()
      setTimeout(type, 20) // Vitesse de frappe (20ms par caractère pour les réponses)
    } else {
      if (messages.value[messageIndex]) {
        messages.value[messageIndex].isTyping = false
      }
      if (callback) callback()
    }
  }
  
  type()
}

function showSuggestionsOneByOne() {
  visibleSuggestions.value = []
  let index = 0
  
  const showNext = () => {
    if (index < quickSuggestions.length) {
      visibleSuggestions.value.push(quickSuggestions[index])
      index++
      setTimeout(showNext, 200) // 200ms entre chaque question
    }
  }
  
  showNext()
}

function openChat() {
  isOpen.value = true
  hasNewMessage.value = false
  showSuggestions.value = true // Réafficher les suggestions à l'ouverture
  
  // Réinitialiser les variables d'animation si nécessaire
  if (messages.value.length === 0) {
    displayedWelcomeText.value = ''
    welcomeComplete.value = false
    visibleSuggestions.value = []
    
    // Démarrer l'animation du message de bienvenue
    setTimeout(() => {
      typeWriter(welcomeText, () => {
        welcomeComplete.value = true
        // Attendre un peu avant d'afficher les questions
        setTimeout(() => {
          showSuggestionsOneByOne()
        }, 500)
      })
    }, 300)
  }
  
  scrollToBottom()
}

function closeChat() {
  isOpen.value = false
}

function sendQuickMessage(suggestion) {
  // Si c'est un objet, prendre la question
  const questionText = typeof suggestion === 'string' ? suggestion : suggestion.question
  inputMessage.value = questionText
  showSuggestions.value = false // Masquer les suggestions quand on envoie une question
  sendMessage()
}

function sendMessage() {
  if (!inputMessage.value.trim() || isTyping.value) return

  const userMessage = inputMessage.value.trim()
  const currentTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  // Ajouter le message de l'utilisateur
  messages.value.push({
    text: userMessage,
    isUser: true,
    time: currentTime
  })

  inputMessage.value = ''
  scrollToBottom()

  // Simuler la frappe
  isTyping.value = true

  // Générer une réponse automatique
  setTimeout(() => {
    const responseData = generateResponse(userMessage)
    const responseTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    
    // Créer le message avec le texte vide initialement
    const messageIndex = messages.value.length
    messages.value.push({
      text: responseData.response,
      displayedText: '',
      isUser: false,
      time: responseTime,
      showSocials: responseData.showSocials || false,
      isTyping: true
    })

    isTyping.value = false
    scrollToBottom()
    
    // Animer la frappe de la réponse
    typeWriterResponse(responseData.response, messageIndex, () => {
      messages.value[messageIndex].isTyping = false
      scrollToBottom()
    })
  }, 1500)
}

function generateResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase()

  // Chercher une correspondance dans la base de connaissances
  for (const [key, data] of Object.entries(knowledgeBase)) {
    if (key === 'default') continue
    
    const hasKeyword = data.keywords.some(keyword => lowerMessage.includes(keyword))
    if (hasKeyword) {
      return {
        response: data.response,
        showSocials: data.showSocials || false
      }
    }
  }

  // Réponse par défaut
  return {
    response: knowledgeBase.default.response,
    showSocials: false
  }
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

onMounted(() => {
  // Afficher une notification après 5 secondes si le chat n'est pas ouvert
  setTimeout(() => {
    if (!isOpen.value) {
      hasNewMessage.value = true
    }
  }, 5000)
  
  // Si le chat est ouvert au montage, démarrer l'animation
  if (isOpen.value && messages.value.length === 0) {
    displayedWelcomeText.value = ''
    welcomeComplete.value = false
    visibleSuggestions.value = []
    
    setTimeout(() => {
      typeWriter(welcomeText, () => {
        welcomeComplete.value = true
        setTimeout(() => {
          showSuggestionsOneByOne()
        }, 500)
      })
    }, 300)
  }
})
</script>

<style scoped>
@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.4s ease-out forwards;
  opacity: 0;
}

/* Scrollbar personnalisée */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>

