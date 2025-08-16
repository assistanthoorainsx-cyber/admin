import React, { useEffect, useRef, useState } from 'react';
import { socket } from '../socket';
import SendIcon from '@mui/icons-material/Send';
import ImageIcon from '@mui/icons-material/Image';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import MicIcon from '@mui/icons-material/Mic';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import apiConfig from '../apiConfig.js';

export default function ChatWindow({ user, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [files, setFiles] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const chatBodyRef = useRef();
  const fileInputRef = useRef();
  const audioInputRef = useRef();

  useEffect(() => {
    socket.emit('join', { room: 'chat_' + user.user_id });
    fetch(apiConfig.getChatMessages(user.user_id))
      .then(res => res.json())
      .then(data => {
        let msgs = [];
        if (Array.isArray(data)) {
          msgs = data.map(([sender, message, timestamp]) => ({ sender, message, timestamp }));
        }
        setMessages(msgs);
      })
      .catch(err => console.error('Error fetching messages:', err));
    
    const handler = (data) => {
      if (data.user_id === user.user_id) {
        fetch(apiConfig.getChatMessages(user.user_id))
          .then(res => res.json())
          .then(data => {
            let msgs = [];
            if (Array.isArray(data)) {
              msgs = data.map(([sender, message, timestamp]) => ({ sender, message, timestamp }));
            }
            setMessages(msgs);
          })
          .catch(err => console.error('Error fetching updated messages:', err));
      }
    };
    socket.on('new_message', handler);
    return () => {
      socket.off('new_message', handler);
    };
  }, [user.user_id]);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/wav' });
        const audioFile = new File([audioBlob], 'voice_message.wav', { type: 'audio/wav' });
        setFiles([audioFile]);
        stream.getTracks().forEach(track => track.stop());
      };
      
      recorder.start();
      setMediaRecorder(recorder);
      setAudioChunks(chunks);
      setIsRecording(true);
    } catch (err) {
      console.error('Error starting recording:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() && files.length === 0) return;
    
    const formData = new FormData();
    if (input.trim()) formData.append('message', input);
    
    files.forEach((file, index) => {
      formData.append('files', file);
    });
    
    fetch(apiConfig.sendChatMessage(user.user_id), {
      method: 'POST',
      body: formData
    }).then(() => {
      setInput('');
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (audioInputRef.current) audioInputRef.current.value = '';
    });
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const renderMessage = (message, index) => {
    const isAdmin = message.sender === 'admin';
    const isUser = message.sender === 'user';
    
    // Check for group media messages first
    const isGroupMedia = message.message && message.message.startsWith('[group_media]');
    if (isGroupMedia) {
      return renderGroupMedia(message, index);
    }
    
    // Check for media types
    const isImage = message.message && message.message.startsWith('[image]');
    const isVideo = message.message && message.message.startsWith('[video]');
    const isVoice = message.message && message.message.startsWith('[voice]');
    const isAudio = message.message && message.message.startsWith('[audio]');
    const isGif = message.message && message.message.startsWith('[gif]');
    const isDocument = message.message && message.message.startsWith('[document]');
    
    let mediaUrl = null;
    let proxyUrl = null;
    if (isImage || isVideo || isVoice || isAudio || isGif || isDocument) {
      mediaUrl = message.message.replace(/^\[(image|video|voice|audio|gif|document)\]/, '');
      
      // Convert Telegram URL to proxy URL for proper access
      if (mediaUrl && mediaUrl.includes('api.telegram.org')) {
        // Extract file path from Telegram URL
        const filePathMatch = mediaUrl.match(/\/file\/bot[^\/]+\/(.+)$/);
        if (filePathMatch) {
          const filePath = filePathMatch[1];
          proxyUrl = `/media/${encodeURIComponent(filePath)}`;
        }
      } else if (mediaUrl) {
        // For other URLs, use media proxy
        proxyUrl = `/media-proxy?path=${encodeURIComponent(mediaUrl)}`;
      }
    }

    // Function to handle media load errors
    const handleMediaError = (e, type) => {
      console.error(`Failed to load ${type}:`, mediaUrl);
      console.error('Proxy URL:', proxyUrl);
      e.target.style.display = 'none';
      // Show fallback text
      const fallback = document.createElement('div');
      fallback.className = 'media-error';
      fallback.innerHTML = `❌ Failed to load ${type}`;
      e.target.parentNode.appendChild(fallback);
    };

    // Function to get file extension for document icon
    const getFileExtension = (url) => {
      if (!url) return '';
      const match = url.match(/\.([a-zA-Z0-9]+)(?:[?#]|$)/);
      return match ? match[1].toLowerCase() : '';
    };

    // Check if this is an admin-sent media message
    const isAdminSent = mediaUrl && (mediaUrl.startsWith('admin-sent-') || !mediaUrl.includes('api.telegram.org'));
    const fileName = isAdminSent ? mediaUrl.replace('admin-sent-', '') : '';

    return (
      <div key={index} className={`message ${isAdmin ? 'admin-message' : 'user-message'}`}>
        <div className="message-content">
          {isImage && (
            <div className="media-message image-message">
              <div className="media-preview">
                {isAdminSent ? (
                  <div className="admin-sent-media">
                    <div className="admin-sent-icon">📤</div>
                    <div className="admin-sent-text">Image sent: {fileName}</div>
                  </div>
                ) : (
                  <img 
                    src={proxyUrl || mediaUrl} 
                    alt="Image" 
                    className="message-image" 
                    onError={(e) => handleMediaError(e, 'image')}
                    onLoad={() => console.log('Image loaded successfully:', proxyUrl || mediaUrl)}
                    crossOrigin="anonymous"
                  />
                )}
                {!isAdminSent && (
                  <div className="media-overlay">
                    <span className="media-type-icon">📷</span>
                  </div>
                )}
              </div>
            </div>
          )}
          {isVideo && (
            <div className="media-message video-message">
              <div className="media-preview">
                {isAdminSent ? (
                  <div className="admin-sent-media">
                    <div className="admin-sent-icon">📤</div>
                    <div className="admin-sent-text">Video sent: {fileName}</div>
                  </div>
                ) : (
                  <video 
                    controls 
                    className="message-video"
                    onError={(e) => handleMediaError(e, 'video')}
                    onLoadStart={() => console.log('Video loading:', proxyUrl || mediaUrl)}
                    poster={proxyUrl ? `${proxyUrl}?thumb=1` : mediaUrl + '?thumb=1'}
                    crossOrigin="anonymous"
                  >
                    <source src={proxyUrl || mediaUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
                {!isAdminSent && (
                  <div className="media-overlay">
                    <span className="media-type-icon">🎥</span>
                    <div className="play-button">▶️</div>
                  </div>
                )}
              </div>
            </div>
          )}
          {isGif && (
            <div className="media-message gif-message">
              <div className="media-preview">
                {isAdminSent ? (
                  <div className="admin-sent-media">
                    <div className="admin-sent-icon">📤</div>
                    <div className="admin-sent-text">GIF sent: {fileName}</div>
                  </div>
                ) : (
                  <img 
                    src={proxyUrl || mediaUrl} 
                    alt="GIF" 
                    className="message-gif"
                    onError={(e) => handleMediaError(e, 'GIF')}
                    onLoad={() => console.log('GIF loaded successfully:', proxyUrl || mediaUrl)}
                    crossOrigin="anonymous"
                  />
                )}
                {!isAdminSent && (
                  <div className="media-overlay">
                    <span className="media-type-icon">🎬</span>
                    <div className="gif-label">GIF</div>
                  </div>
                )}
              </div>
            </div>
          )}
          {isVoice && (
            <div className="media-message voice-message">
              <div className="voice-bubble">
                <div className="voice-icon">🎤</div>
                {isAdminSent ? (
                  <div className="admin-sent-audio">
                    <div className="admin-sent-text">Voice sent: {fileName}</div>
                  </div>
                ) : (
                  <audio 
                    controls 
                    className="message-audio"
                    onError={(e) => handleMediaError(e, 'voice')}
                    onLoadStart={() => console.log('Voice loading:', proxyUrl || mediaUrl)}
                    crossOrigin="anonymous"
                  >
                    <source src={proxyUrl || mediaUrl} type="audio/wav" />
                    Your browser does not support the audio tag.
                  </audio>
                )}
                <div className="voice-duration">0:00</div>
              </div>
            </div>
          )}
          {isAudio && (
            <div className="media-message audio-message">
              <div className="audio-bubble">
                <div className="audio-icon">🎵</div>
                {isAdminSent ? (
                  <div className="admin-sent-audio">
                    <div className="admin-sent-text">Audio sent: {fileName}</div>
                  </div>
                ) : (
                  <audio 
                    controls 
                    className="message-audio"
                    onError={(e) => handleMediaError(e, 'audio')}
                    onLoadStart={() => console.log('Audio loading:', proxyUrl || mediaUrl)}
                    crossOrigin="anonymous"
                  >
                    <source src={proxyUrl || mediaUrl} type="audio/mpeg" />
                    Your browser does not support the audio tag.
                  </audio>
                )}
                <div className="audio-info">
                  <div className="audio-title">Audio File</div>
                  <div className="audio-duration">0:00</div>
                </div>
              </div>
            </div>
          )}
          {isDocument && (
            <div className="media-message document-message">
              <div className="document-bubble">
                <div className="document-icon">
                  {getFileExtension(mediaUrl) === 'pdf' ? '📄' : 
                   getFileExtension(mediaUrl) === 'doc' || getFileExtension(mediaUrl) === 'docx' ? '📝' :
                   getFileExtension(mediaUrl) === 'xls' || getFileExtension(mediaUrl) === 'xlsx' ? '📊' :
                   getFileExtension(mediaUrl) === 'ppt' || getFileExtension(mediaUrl) === 'pptx' ? '📈' :
                   getFileExtension(mediaUrl) === 'zip' || getFileExtension(mediaUrl) === 'rar' ? '📦' :
                   '📎'}
                </div>
                <div className="document-info">
                  <div className="document-name">
                    {isAdminSent ? `Document sent: ${fileName}` : 'Document'}
                  </div>
                  <div className="document-ext">
                    {isAdminSent ? getFileExtension(fileName).toUpperCase() : getFileExtension(mediaUrl).toUpperCase()}
                  </div>
                </div>
                {!isAdminSent && (
                  <a 
                    href={proxyUrl || mediaUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="document-download"
                    onClick={(e) => {
                      console.log('Document link clicked:', proxyUrl || mediaUrl);
                    }}
                  >
                    ⬇️
                  </a>
                )}
              </div>
            </div>
          )}
          {!isImage && !isVideo && !isVoice && !isAudio && !isGif && !isDocument && (
            <div className="text-message">
              {message.message}
            </div>
          )}
          <div className="message-time">
            {new Date(message.timestamp).toLocaleTimeString()}
          </div>
        </div>
      </div>
    );
  };

  // Function to render group media in grid format
  const renderGroupMedia = (message, index) => {
    const isAdmin = message.sender === 'admin';
    
    try {
      // Parse the group media data
      const groupMediaData = JSON.parse(message.message.replace('[group_media]', ''));
      const groupItems = groupMediaData.items || [];
      const mediaCount = groupItems.length;
      
      // Determine grid class based on media count
      const gridClass = `grid-${Math.min(mediaCount, 9)}`;
      
      return (
        <div key={index} className={`message ${isAdmin ? 'admin-message' : 'user-message'}`}>
          <div className="message-content">
            <div className={`media-message media-grid ${gridClass}`}>
              {groupItems.slice(0, 9).map((media, mediaIndex) => {
                const mediaUrl = media.file_url;
                let proxyUrl = null;
                
                // Convert Telegram URL to proxy URL
                if (mediaUrl && mediaUrl.includes('api.telegram.org')) {
                  const filePathMatch = mediaUrl.match(/\/file\/bot[^\/]+\/(.+)$/);
                  if (filePathMatch) {
                    const filePath = filePathMatch[1];
                    proxyUrl = `/media/${encodeURIComponent(filePath)}`;
                  }
                } else if (mediaUrl) {
                  proxyUrl = `/media-proxy?path=${encodeURIComponent(mediaUrl)}`;
                }

                const handleMediaError = (e, type) => {
                  console.error(`Failed to load ${type}:`, mediaUrl);
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'media-error';
                  fallback.innerHTML = `❌ Failed to load ${type}`;
                  e.target.parentNode.appendChild(fallback);
                };

                return (
                  <div key={mediaIndex} className="media-item">
                    {media.type === 'image' && (
                      <div className="media-preview">
                        <img 
                          src={proxyUrl || mediaUrl} 
                          alt={`Image ${mediaIndex + 1}`} 
                          className="message-image"
                          onError={(e) => handleMediaError(e, 'image')}
                          crossOrigin="anonymous"
                        />
                        <div className="media-overlay">
                          <span className="media-type-icon">📷</span>
                        </div>
                      </div>
                    )}
                    {media.type === 'video' && (
                      <div className="media-preview">
                        <video 
                          controls 
                          className="message-video"
                          onError={(e) => handleMediaError(e, 'video')}
                          poster={proxyUrl ? `${proxyUrl}?thumb=1` : mediaUrl + '?thumb=1'}
                          crossOrigin="anonymous"
                        >
                          <source src={proxyUrl || mediaUrl} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                        <div className="media-overlay">
                          <span className="media-type-icon">🎥</span>
                          <div className="play-button">▶️</div>
                        </div>
                      </div>
                    )}
                    {media.type === 'gif' && (
                      <div className="media-preview">
                        <img 
                          src={proxyUrl || mediaUrl} 
                          alt={`GIF ${mediaIndex + 1}`} 
                          className="message-gif"
                          onError={(e) => handleMediaError(e, 'GIF')}
                          crossOrigin="anonymous"
                        />
                        <div className="media-overlay">
                          <span className="media-type-icon">🎬</span>
                          <div className="gif-label">GIF</div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              {mediaCount > 9 && (
                <div className="media-item grid-count">
                  +{mediaCount - 9} more
                </div>
              )}
            </div>
            <div className="message-time">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      );
    } catch (error) {
      console.error('Error parsing group media:', error);
      // Fallback to text message
      return (
        <div key={index} className={`message ${isAdmin ? 'admin-message' : 'user-message'}`}>
          <div className="message-content">
            <div className="text-message">
              {message.message}
            </div>
            <div className="message-time">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="chat-popup messenger-style">
      <div className="chat-popup-header">
        <div className="user-info">
        <span className="user-avatar">{(user.full_name || 'U')[0]}</span>
          <div className="user-details">
            <span className="user-name">{user.full_name || 'User'}</span>
            {user.username && <span className="user-username">@{user.username}</span>}
            {user.is_online && <span className="online-indicator">🟢 Online</span>}
          </div>
        </div>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      
      <div className="chat-popup-body" ref={chatBodyRef}>
        {messages.map((message, index) => renderMessage(message, index))}
      </div>
      
      {files.length > 0 && (
        <div className="selected-files">
          {files.map((file, index) => (
            <div key={index} className="file-preview">
              <span>{file.name}</span>
              <button onClick={() => removeFile(index)}>&times;</button>
            </div>
          ))}
        </div>
      )}
      
      <form className="chat-popup-footer" onSubmit={sendMessage} encType="multipart/form-data">
        <div className="input-group">
          <button type="button" className="media-btn" onClick={() => fileInputRef.current?.click()}>
            <ImageIcon />
          </button>
          <button type="button" className="media-btn" onClick={() => audioInputRef.current?.click()}>
            <VideoLibraryIcon />
          </button>
          <button 
            type="button" 
            className={`media-btn ${isRecording ? 'recording' : ''}`}
            onMouseDown={startRecording}
            onMouseUp={stopRecording}
            onTouchStart={startRecording}
            onTouchEnd={stopRecording}
          >
            <MicIcon />
          </button>
          <button type="button" className="media-btn">
            <AttachFileIcon />
          </button>
          <button type="button" className="media-btn">
            <EmojiEmotionsIcon />
          </button>
        </div>
        
        <input
          type="text"
          className="message-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ borderRadius: 18, marginRight: 8 }}
        />
        
        <button className="send-btn" type="submit">
          <SendIcon />
        </button>
        
        <input
          type="file"
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
          ref={fileInputRef}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          multiple
        />
        
        <input
          type="file"
          accept="audio/*"
          ref={audioInputRef}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </form>
    </div>
  );
}
