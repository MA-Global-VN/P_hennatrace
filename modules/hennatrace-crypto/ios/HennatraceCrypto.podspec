Pod::Spec.new do |s|
  s.name           = 'HennatraceCrypto'
  s.version        = '0.1.0'
  s.summary        = 'Henna Trace backup crypto: PBKDF2, raw DEFLATE, AES-GCM, SHA-256'
  s.description    = 'Henna Trace backup crypto: PBKDF2, raw DEFLATE, AES-GCM, SHA-256'
  s.author         = ''
  s.homepage       = 'https://github.com/MA-Global-VN/P_hennatrace'
  s.license        = 'UNLICENSED'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'
  s.frameworks = 'CryptoKit'
  s.libraries = 'compression'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = '**/*.{h,m,swift}'
end
