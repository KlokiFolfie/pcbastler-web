// All EN texts. The only place to edit them.
export default {
  htmlLang: 'en',
  slugs: {
    home: '',
    pc: 'custom-pc',
    net: 'networks',
    smart: 'smart-home',
    repair: 'repair',
    print: '3d-printing',
    contact: 'contact',
    privacy: 'privacy',
    it: 'it-services',
  },
  ui: {
    reviews: 'What clients say',
    translated: { sk: 'translated from Slovak', cs: 'translated from Czech' },
    notFound: [
      'Page not found',
      'This page has probably gone for recycling. Try again from the start.',
      'Back home',
    ],
    motion: ['Pause motion', 'Resume motion'],
    call: 'Call',
    top: 'Back to top',
    pick: {
      title: 'What can we help with?',
      more: 'More about this service',
      problems: [
        ['My computer is slow or noisy', 'pc'],
        ['I want a new computer', 'pc'],
        ['Wi-Fi doesn’t reach everywhere', 'net'],
        ['Cracked screen or broken port', 'pc'],
        ['I want lower heating bills', 'smart'],
        ['A plastic part broke', 'print'],
      ],
    },
    charity: {
      title: 'Podaj notebook ďalej',
      text: "A non-profit project we helped set up. An old laptop doesn’t have to be recycled: if needed, we repair it, prepare it and pass it on to someone who needs one.",
      cta: 'Donate a laptop',
      flow: ['Don’t bin it', 'Donate it', 'We fix it', 'We help'],
    },
    menu: 'Menu',
    services: 'Services',
    contact: 'Contact',
    write: 'Get in touch',
    whatsapp: 'WhatsApp',
    country: { sk: 'Slovakia', cz: 'Czechia' },
    langName: 'English',
    form: {
      title: 'Get in touch',
      lead: "A few sentences about what you need are enough. We’ll get back to you as soon as we can. Quotes are free and non-binding.",
      name: 'Name',
      company: 'Company (optional)',
      phone: 'Phone',
      email: 'Email',
      message: 'What do you need help with?',
      prefer: 'How should we contact you?',
      callMe: 'Call me',
      writeMe: 'Write to me',
      send: 'Send message',
      note: 'We use your details only to answer your request.',
      privacy: 'Privacy',
      ok: 'Thank you, we received your message. We will get back to you as soon as we can.',
      fail: 'We could not send your message. Please try again or give us a call.',
    },
    prices: {
      diag: 'Diagnostics',
      diagNote: 'charged only if you decline the repair',
    },
    footer: {
      company: 'Operated by',
      social: 'Follow us',
      privacy: 'Privacy',
      visits: 'These are not branches with fixed opening hours. Please arrange a visit in advance by phone or email.',
    },
    area: {
      title: 'Where we work',
      lead: 'We are based near Senec and in Prague. We work across Slovakia and Czechia, and abroad when needed.',
      places: ['Bratislava, Senec', 'Prague'],
      visits: 'These are not branches with fixed opening hours. Please arrange a visit in advance by phone or email.',
    },
  },
  home: {
    title: 'PC Bastler: custom PCs, repair and Wi-Fi | Slovakia, Czechia',
    description: 'Custom PCs with a 3-year warranty, repairs, Wi-Fi and networks, IT for small businesses, smart homes and 3D printing. Bratislava, Senec, Prague.',
    h1: 'IT from the PC to the smart home',
    lead: 'Computers, Wi-Fi, business IT and smart homes for households and small businesses in Slovakia and Czechia. We supply the hardware, set it up and keep looking after it.',
    servicesTitle: 'What we do',
    time: [
      'A time that suits you',
      'We agree together when we come over or when you collect your PC, and we try not to keep you waiting longer than needed.',
    ],
    why: [
      [
        'No surprises on price',
        'Before we start, we tell you roughly what it will cost. If that changes, you hear from us before we carry on.',
      ],
      [
        'Careful work',
        'Tidy cabling, every build [[stress-tested|A program pushes the processor, graphics and memory to the limit for longer than you ever will. A weak part shows itself here, not at your desk.]]. We do it the way we would want it at home.',
      ],
      ['Repair or buy new?', "We’ll tell you straight. If a repair will do, we won’t sell you anything new."],
    ],
  },
  services: {
    pc: {
      name: "Custom PCs and repair",
      short: "A PC built for your work or games, with a 3-year warranty. When something breaks, we fix it in-house.",
      title: "Custom PCs with a 3-year warranty and repair | PC Bastler",
      meta: "Custom PCs with a 3-year warranty, plus upgrades and repairs for computers, laptops and phones. Built and stress-tested for hours. Slovakia and Czechia.",
      lead: "Tell us what you expect from your new computer. We design it from quality, reliable components, build it and stress-test it for several hours. And because we stand behind our work, you get a 3-year warranty on both the parts and the labour. We repair broken computers, laptops and phones too.",
      cta: "Design my PC",
      repairLink: "I need a repair",
      features: [
        ["Parts that belong together", "A gaming PC needs different parts than an office one. We choose them to fit each other, so you don’t pay for performance you won’t use."],
        ["3-year warranty", "On every new PC from us. We stand behind our work. If something goes wrong, you know who to call."],
        ["Quiet running", "Good cooling means lower temperatures and less noise. A PC doesn’t have to roar while you work."],
        ["Tested under load", "Before handover, the build runs under load for several hours. We would rather find a fault than have you find it."],
      ],
      stepsTitle: "How a build works",
      steps: [
        ["Consultation", "You tell us what the PC is for and what you want to spend. We propose a build with a price and adjust it until it feels right."],
        ["Assembly", "With your approval we order the parts, check them and assemble. The processor gets good [[thermal paste|A thin layer between the processor and the cooler. It fills tiny unevenness in the metal so heat passes to the cooler faster.]]. We route the cables so they look good and don’t block the airflow."],
        ["Setup", "We update and configure the BIOS, then install the system, [[drivers|Small programs the system uses to run the graphics, sound or network. Current drivers mean fewer bugs and better performance.]] and updates."],
        ["Software", "If you like, we add a browser, Office, games or other software, so you can start the moment you switch on."],
        ["Stress test", "We run the finished PC harder than you will, for several hours. If a fault is hiding somewhere, we want it to show up here."],
        ["Handover", "You collect the tested PC in person with a walkthrough, or we pack it and send it by courier."],
      ],
      rot: "design, build, repair",
      perk: "gaming and work PCs, 3-year warranty on new builds, upgrades and repairs",
      mark: ["so that any problem shows up with us, not with you", "more than a hundred PCs", "we will design the rest"],
      stats: {"built":"PCs built","warranty":"Warranty","years":"years","sr":"100+ PCs built. 3-year warranty on new builds."},
      // [word with the bubble, rest of the sentence, bubble text]
      delid: ["Delidding","is our option for the most demanding customers. A delidded processor runs cooler, so it holds higher performance for longer. The warranty does not cover the delidding itself.","Delidding means taking the metal lid off the processor and replacing the material under it. Heat then moves to the cooler better."],
      story: [
        "With a new PC we start with one question: what will you do on it? Play, work, study, run a business?",
        "Based on the answer we design the build, assemble it, set it up and [[stress-test|A program pushes the processor, graphics and memory to the limit for longer than you ever will. A weak part shows itself here, not at your desk.]] it for several hours, so that any problem shows up with us, not with you. A new computer comes with a three-year warranty.",
        "We have worked with computers for ten years. It began as a hobby, and today we have built more than a hundred PCs.",
        "You don’t need to know what a [[BIOS|The basic program of a computer, which starts before the operating system. Among other things it decides how fast the memory runs and what the computer boots from.]] is, that’s our job. Tell us what the PC is for and we will design the rest. No obligation.",
        "If you like, we also make custom cabling: [[sleeved cables|Every wire has a textile sleeve. The cable bends nicely, holds its shape and looks tidy inside the case.]] in the lengths and colours you choose. We use quality materials from a German manufacturer.",
      ],
    },
    net: {
      name: 'Networks & Wi-Fi',
      short: 'Wi-Fi that reaches every room, office and the terrace. Ubiquiti, TP-Link and, for special cases, MikroTik.',
      title: 'Wi-Fi and networks for homes and businesses | PC Bastler',
      meta: 'Wi-Fi and wired networks for homes, offices, guesthouses and restaurants. Ubiquiti UniFi and TP-Link Omada, installed, set up and managed remotely.',
      lead: 'Wi-Fi and wired networks for homes, businesses, venues and holiday properties, from a single flat to a guesthouse with a terrace.',
      cta: 'Get a no-obligation quote',
      features: [
        ['One system', 'You see and manage the Wi-Fi and the wired network in one app. Access points and connected devices are in the same place.'],
        ['Performance', 'Fast Wi-Fi on current [[standards|Wi-Fi develops in generations (Wi-Fi 6, 6E, 7). A newer generation handles more devices at once.]], including the spots where the signal drops today.'],
        ['Easy to extend', 'A new room, office or garden house? We add another [[access point|A device that broadcasts the Wi-Fi. A bigger flat or guesthouse needs more of them for the signal to reach everywhere.]] without redoing the network.'],
        ['Remote management', 'You can check the network on your phone. With your permission we can fix it remotely, without a trip out.'],
      ],
      listTitle: 'Brands we work with',
      brandNote: 'Ubiquiti® and UniFi® are trademarks of Ubiquiti Inc. in the United States and other countries. Other marks belong to their owners.',
      brands: [
        ['ubiquiti', 'Ubiquiti', 'The most modern solutions for demanding users. We use the UniFi line.'],
        ['tplink', 'TP-Link', 'Lots of performance for the money: the Omada line and Deco for homes.'],
        ['mikrotik', 'MikroTik', 'For special cases where the network needs detailed configuration.'],
        ['teltonika', 'Teltonika', 'Industrial 4G/5G routers for places where there is no cable internet connection.'],
      ],
      stepsTitle: 'How it goes',
      steps: [
        ['You write to us', 'You describe the space, what should be connected and what does not work today. A floor plan or a few photos help. We get back to you and agree on the next step.'],
        ['Site visit', 'We look at the walls, floors, outdoor areas, the internet connection and any existing cables. Around Prague, Bratislava and Senec the visit is free, elsewhere by agreement.'],
        ['Design and quote', 'We work out where the Wi-Fi goes, which cables are needed and what hardware to use. You approve the price up front.'],
        ['Cabling and mounting', 'We run the cables and mount the hardware. You give us access to the rooms and tell us in advance where we must not drill and when work would disrupt your business or household.'],
        ['Setup and test', 'We set up the network and passwords and connect your devices. Then we check the signal together in the places you showed us.'],
        ['Handover and training', 'You get the login details and of course we show you how it all works. By agreement we [[monitor the network passively|The network reports outages and problems to us. We change nothing, we just see when something is wrong and get in touch.]] or keep [[remote access|A connection to your network over the internet, only with your consent. We can then fix settings without travelling.]], so any problem can be solved faster.'],
      ],
      perk: 'Ubiquiti, TP-Link and MikroTik, cabling and remote management',
      rot: 'design, configure, connect',
      mark: ['We start with your space, not with a catalogue', 'You can manage the network yourself from your phone', 'safely reach home or the office from anywhere', 'with no obligation'],
      story: [
        'Friday evening, a full restaurant, and orders stop going through. At a guesthouse the Wi-Fi in a guest’s room is down. At home the picture vanishes in the middle of a video call.',
        'More depends on your network than you usually notice. We build it for small businesses, doctor’s offices, restaurants, guesthouses and small hotels with no IT person of their own, for households, and for owners of holiday apartments and cottages.',
        'We start with your space, not with a catalogue: where people work, where guests sit, where you watch TV at home and where the signal drops. Only then do we choose the hardware.',
        'We place the Wi-Fi so it is where you need it, including the bedroom, the study and the terrace.',
        'Guests get [[their own network|A separate Wi-Fi for guests. It gets them onto the internet but not to your computers, printer or files.]], so they are comfortable and cannot reach your devices. And of course we set up a [[VPN|A secured tunnel over the internet into your network. From outside you connect as if you were sitting at home.]], so you can safely reach home or the office from anywhere.',
        'You can manage the network yourself from your phone. If you prefer, we can keep an eye on it too. With your permission we can connect remotely and fix some problems without a visit, which helps most with a cottage or an apartment you do not want to travel to for every small thing.',
        'Tell us what kind of space you have and where it drops. We will get back to you as soon as we can, with no obligation.',
      ],
      starlink: {
        title: 'When cable and mobile signal are not enough: Starlink',
        lead: 'Starlink is internet from low-orbit satellites. It works wherever the dish can see the sky, even in a valley with no fibre and no decent mobile signal. We choose it, mount it and connect it to your network.',
        cards: [
          ['Home and cottage', 'A residential plan with unlimited data for a house, cottage or holiday flat where nothing else works. Typical latency is around 25 to 50 ms, enough for video calls, streaming and working from home. Which plans you can order depends on your address.'],
          ['Business and premises', 'A guesthouse, surgery, building site or farm with no decent connection, or a business that wants a backup line. We connect Starlink next to the main line so it takes over on its own when that fails. Business plans with priority access to the network exist too, and we pick one and price it for your address.'],
          ['Roaming on the move', 'The smaller Mini dish for a caravan, a boat, a building site or an event, small enough for a backpack. Roam has a data limit and its own rules for use on the move and abroad, so we go through what you need first.'],
        ],
        bestTitle: 'Where Starlink pays off most',
        best: [
          'A mountain cottage or holiday flat with no fibre, in thinly covered areas such as Orava, the Tatras, the Bohemian Forest or the Giant Mountains.',
          'A family house on the edge of a village that neither fibre nor decent 4G/5G reaches.',
          'A guesthouse or mountain chalet where guests expect Wi-Fi that does not drop.',
          'A backup for a business, surgery or restaurant: the till and bookings keep running when the main line fails.',
          'Building sites, farms and events that need internet for a few weeks.',
        ],
        note: 'The dish needs a clear view of the sky, so before you order we check the roof, wall or mast and the trees around it. It copes with winter, rain and snow, though short drop-outs in heavy weather can happen. Exact plans and prices for your address come with the quote, because they vary with location and over time.',
      },
    },
    smart: {
      name: 'Smart home',
      short: "Heating, lights and garden watering that run themselves. You don’t heat an empty flat, and you don’t walk round switching lights off at night.",
      title: 'Smart home: heating, lights, garden | PC Bastler',
      meta: 'Smart home: heating, lights and irrigation that run on their own and from your phone. Works in finished homes too, wireless with no cutting into walls.',
      lead: 'A home that knows when to heat and when to switch off. Start with one thing and add more when you feel like it.',
      cta: 'Plan my smart home',
      features: [
        ['Heating', 'The heating knows when you are home. Plans changed? Adjust it on your phone.'],
        ['Lighting', 'Lights come on at dusk and go off when you leave. One tap sets the [[evening scene|A saved setting for several lights at once, for example dimmed light in the living room for a film.]].'],
        ['Overview', 'You see energy use and temperatures on your phone, so you know where to save.'],
        ['Garden', 'Watering runs on a schedule, and you can start or stop it from your phone any time.'],
      ],
      formChips: {
        legend: 'What are you interested in (optional)',
        list: ['Heating', 'Lighting', 'Sensors', 'Garden and irrigation', 'Energy use', 'Connecting apps'],
      },
      casesTitle: 'When to get in touch',
      casesLead: 'A smart home usually starts with one of these.',
      cases: [
        ['You are moving house', 'We set up the radiator valves, bulbs and sensors before you move in, so the house is ready from day one.'],
        ['Your home is already finished', 'Radiator valves, bulbs and sensors connect wirelessly. We fit them without building work.'],
        ['You let out a flat or a cottage', 'Turn the heating on from your phone before guests arrive and down after they leave. No need to drive over for that.'],
        ['You run a shop or an office', 'Lights and heating follow your opening hours. Nobody walks round at night checking that everything is off.'],
        ['You are going on holiday', 'Turn the heating down from your phone and back up the day before you return. Meanwhile the garden gets watered on schedule.'],
        ['You have more apps than rooms', 'Bulbs in one app, the thermostat in another, plugs in a third. We bring them into one.'],
      ],
      together: {
        title: 'One system instead of five apps',
        open: 'That last one is the most common. A smart home gets bought piece by piece, and the things that should work together know nothing about each other.',
        mark: 'know nothing about each other',
        body: [
          'A bulb from one shop, a thermostat from another, a plug from a sale. Each works, but only on its own. The lights do not know you have left, the heating does not know a window is open, and you keep switching between apps.',
          'When we set it up, we choose devices that talk to each other and connect them in one app. Then an open window can turn the heating down, and leaving the house can switch off the lights.',
          'You control the whole home from one place and can change the rules yourself. When you get stuck, you call one number.',
        ],
        points: ['One app', 'Devices that know about each other', 'One number to call'],
      },
      more: {
        title: 'What you can add later',
        lead: 'Once the basics work, you add more one thing at a time. There is no need to plan it all at once.',
        blocks: [
          {
            name: 'House and flat',
            rows: [
              ['Humidity', 'tells you when a room needs airing'],
              ['Windows', 'no heating in a room with an open window'],
              ['Plugs', 'switch off what does not need to sit on standby all night'],
              ['Control', 'from your phone, by voice or with a wireless button'],
            ],
            note: 'Anything new joins what you already have, and you control it in the same app.',
          },
          {
            name: 'Garden and outside',
            rows: [
              ['Irrigation', 'in zones, the lawn and the beds separately'],
              ['Soil moisture', 'watering only when the soil is dry'],
              ['Greenhouse', 'temperature and humidity on your phone'],
              ['Control', 'from your phone, even when you are away'],
            ],
            note: 'We split the zones to suit your garden, so the lawn and the beds each get as much water as they need.',
          },
        ],
      },
      stepsTitle: 'How it goes',
      steps: [
        ['Plan', 'We walk through the house or flat and agree where to start: heating, lights or garden.'],
        ['Install', 'We fit the [[radiator valves|A smart thermostatic head on the radiator. It opens and closes the valve to match the temperature you set on your phone.]], bulbs and [[sensors|Small sensors for temperature, movement or an open window. They tell the house when to heat or switch on the lights.]] and connect them in one app.'],
        ['Automate', 'We set the [[rules|Instructions of the “when, then” kind: when you get up, the bathroom heats; when it gets dark, the outside lights come on.]], for example heating around when you get up, or watering in the evening.'],
        ['Handover', 'We show you how to control it all from your phone and adjust the rules until they suit you.'],
      ],
      perk: 'heating, lights and irrigation, wireless with no cutting into walls',
      rot: 'plan, connect, automate',
      mark: ['The bathroom is warm when you walk in', 'You can start with one thing'],
      story: [
        'You climb out from under the duvet and the bathroom is cold. Or the opposite: you heated an empty flat all day because there was no time to change anything before leaving.',
        'Your heating can know when you get up and when you leave. The bathroom is warm when you walk in, and when you are out, nothing is heated for no reason. You do not have to think about it.',
        'Lights and the garden work the same way. No walking round the rooms in the evening, and if you are not sure, you check your phone. You can start with one thing and add more later, [[wirelessly|The devices talk over radio, not cables. No new wiring and no cutting into walls.]] in a finished home too.',
        'Tell us what your home should do for you.',
      ],
    },
    repair: {
      name: "Repair",
      short: "PCs, laptops, phones and consoles, Apple included. We tell you the price before we fix anything.",
      lead: "Computer, laptop, phone, tablet or console, Apple too. First we find out what is wrong, then we tell you the price, and we only repair once you agree.",
      cta: "Fix it",
      features: [
        ["Hardware", "We replace a faulty part or connector, USB, power or proprietary. An older computer can be [[upgraded|Swapping or adding a part, such as a faster drive or more memory, so an older computer keeps serving well.]] too."],
        ["Software", "We reinstall the system and programs and remove malware. We can also supply the software, with original or [[second-hand licences|Legal licences the first owner no longer uses. They work just like new ones and cost less.]]."],
        ["Cleaning and care", "We clear the dust and replace the thermal paste, so the device runs cooler and lasts longer."],
        ["Liquid damage", "Tea on the keyboard, water on the board. We remove the corrosion and preserve the board."],
      ],
      listTitle: "What we repair",
      list: [
        "Desktop PCs and laptops",
        "Phones and tablets",
        "Game consoles",
      ],
      note: "We also sell spare parts if you want to do the repair yourself: displays, keyboards, batteries, adapters, drives and [[RAM|The working memory where the computer keeps whatever it is doing right now. When it runs short, the computer slows down.]]. Write to us and we will send you a no-obligation quote.",
      mark: "We diagnose the fault first and then tell you the price",
      story: [
        "You press the button, the fans spin up, but the screen stays black. And you are already counting what is on that drive: photos, unfinished work, saved games.",
        "You don’t need to know what is wrong with it, that’s our job. Tell us what the device does or doesn’t do. “I don’t know what’s wrong with it” is fine.",
        "We diagnose the fault first and then tell you the price. We start the repair only once you agree.",
        "If a repair doesn’t pay off and buying new makes more sense, we will say so straight away. We can supply new or [[refurbished|A used device that was professionally cleaned, tested and made ready for further use. It costs less than new.]] equipment from trusted suppliers.",
      ],
      stepsTitle: "How a repair goes",
      steps: [
        ["Get in touch", "Call, message us on WhatsApp or use the form and describe what the device is doing. Please arrange a visit in advance."],
        ["Diagnosis", "We find out what is broken and propose a fix. We also tell you whether a repair is worth it at all."],
        ["Price first", "After diagnosis we tell you the exact repair price. We do not repair without your approval."],
        ["Repair", "Once you approve the price, we repair the device as quickly as we can. You can collect it by arrangement, or we send it by courier."],
      ],
    },
    print: {
      name: '3D printing',
      short: "A broken plastic part you can’t buy any more? We make it. Holders, covers and prototypes too.",
      title: '3D printing of spare parts and prototypes | PC Bastler',
      meta: '3D printing of spare parts you can no longer buy, plus holders, covers and prototypes. A broken piece, a photo with measurements or a sketch is enough.',
      lead: 'Part no longer made? We print it. Holders, covers and prototypes too.',
      cta: 'Print it for me',
      features: [
        ['Spare parts', 'Broken clip, cover or wheel? We design and print it.'],
        ['Prototypes', 'A piece you can hold and try before the idea goes to production.'],
        ['Holders & covers', 'A router holder under the desk, a cover for electronics, an organiser for the workshop.'],
        ['Outdoor parts', 'A gate latch, a label or a holder for the balcony, printed in a material made for outdoor use.'],
      ],
      stepsTitle: 'How it goes',
      steps: [
        ["You get in touch", "Tell us what broke or what you need made, and send a photo with measurements. We tell you whether the part is worth printing and in which material."],
        ["Model", "If you have no model, we design one from the original piece, a photo or a sketch."],
        ["Print", "We print the part and check that it fits."],
        ["Handover", "You collect the finished part in person or we send it by courier."],
      ],
      casesTitle: "When to get in touch",
      casesLead: "It usually starts with one of these situations.",
      cases: [
        ["A part broke and you can’t buy it any more", "A drawer clip, a washing machine catch, a trolley wheel. The maker no longer has them, or you can’t get hold of one. A new one can often be made from the old piece."],
        ["It’s only sold as a whole assembly", "For one small piece of plastic you would have to buy the whole cover or mechanism. Often it is enough to print just that one part."],
        ["You need a holder that fits exactly", "A router under the desk, a charger on the wall, cables along the furniture. We design the holder to your measurements."],
        ["You have an idea and want to hold it", "We print a trial piece. You check the shape and size before the idea goes to production."],
        ["You have a 3D model but no printer", "Send us the file, downloaded online or from a designer. We look it over, print it and tell you if anything won’t work."],
        ["You need just one piece", "We print from a single piece. You don’t have to order a batch to make one broken part worth replacing."],
      ],
      more: {
        "title": "What to send us and what we print with",
        "lead": "We make the part from whatever you have to hand. Any one of these is enough.",
        "blocks": [
          {
            "name": "What to send",
            "rows": [
              [
                "The original piece",
                "even broken, glued or incomplete"
              ],
              [
                "A photo with measurements",
                "ideally with a ruler or [[calipers|A measuring tool with jaws that reads a dimension to a tenth of a millimetre. Useful for parts that must fit exactly.]] next to it"
              ],
              [
                "A sketch",
                "by hand on paper is fine, with the main dimensions"
              ],
              [
                "A [[3D model|A computer file with the shape of the part. The printer builds the part from it.]]",
                "an STL, STEP or 3MF file"
              ]
            ],
            "note": "If you have no model, we design it."
          },
          {
            "name": "Materials",
            "rows": [
              [
                "PLA",
                "stiff and precise, for holders, organisers and indoor prototypes"
              ],
              [
                "PETG",
                "tougher and more heat resistant, for parts that take some strain"
              ],
              [
                "ASA",
                "for outdoors, more resistant to sun and weather"
              ],
              [
                "TPU",
                "flexible like rubber, for seals, bumpers and feet"
              ]
            ],
            "note": "On request we also print in more exotic materials. If you are not sure which one suits, just ask."
          }
        ]
      },
      calc: {"quality": "Quality", "qualities": [["Fast", "Layers of about 0.28 mm. The shortest print, and layers show on the surface. Good for technical parts and test pieces."], ["Standard", "Layers of about 0.2 mm. A good balance of time and looks. Right for most parts."], ["Fine", "Layers of about 0.12 mm. A smoother surface and finer detail, but the print takes longer."]], "other": "Other", "otherAsk": "Which material do you need?", "otherHint": "e.g. PC, nylon, carbon fibre filled", "otherNote": "We give the price for another material once you write to us. Use the form below.", "vatLegend": "Price with or without VAT", "vatSwitch": ["incl. VAT", "excl. VAT"], "vatIn": "incl. {n}% VAT", "vatOut": "excl. VAT", "vatNone": "we are not VAT registered", "title": "Price estimate from a 3D model", "lead": "Upload a model, pick the material and how many pieces. You see a rough price straight away.", "privacy": "The model is processed right in your browser. It is never uploaded or stored.", "drop": ["Choose a file or drop it here", "STL, 3MF or OBJ"], "again": "Another file", "unit": "Model units", "units": ["mm", "cm", "inches"], "material": "Material", "fill": "Strength", "fills": ["Light", "Standard", "Solid"], "qty": "Pieces", "less": "Fewer", "more": "More", "size": "Size", "weight": "Weight per piece", "time": "Total print time", "result": "Rough price", "empty": "The price shows once you upload a model.", "off": "includes {n}% off for quantity", "note": "The estimate only looks at the shape. Supports, colour and finishing we judge once we see the model.", "draft": "Sample prices. Not valid yet.", "big": "The model does not fit our print area ({bed}). We can split it into several parts, write to us.", "small": "The model is very small. It may be in another unit, try changing it.", "err": "We could not open this file. Try STL, or send it to us by e-mail.", "format": "We do not know this format. Upload STL, 3MF or OBJ.", "step": "We cannot read STEP in the browser. Write to us using the form below and send the file by e-mail.", "send": "Send an enquiry with this estimate", "sendNote": "Only the numbers from the estimate go into the message, not the model.", "mail": ["Estimate from the website calculator", "File"], "chip": "I have a 3D model"},
            formChips: {"legend": "What you need (optional)", "list": ["Spare part", "Holder or cover", "Prototype", "Outdoor part", "I have a 3D model", "I need a model"]},
      perk: 'prototypes and spare parts from a single piece, even for things no longer made',
      rot: 'model, print, deliver',
      mark: 'we will tell you straight',
      story: [
        'A small piece of plastic breaks, a handle or a catch, and suddenly a drawer will not close or a whole appliance is out of use. You either cannot find the spare part, or it is only sold as a whole assembly.',
        'A part you cannot buy can often be made. You do not need a drawing or modelling skills. The broken piece, a photo with dimensions or a sketch on paper is enough. We design the model, print the part and check that it fits. The same way we make a custom holder, a case for electronics or a [[prototype|The first trial piece of a product. You check its shape and size before you go into production.]] of an idea.',
        'Not everything is worth printing. If that is the case, we will tell you straight.',
        'Tell us what broke or what you need made, with rough dimensions.',
      ],
    },
    it: {
      perk: "hardware, network, backups, care, signage and sound",
      name: 'IT services',
      short: 'Support, backups, cloud and Microsoft 365. We also supply hardware and a meeting room with video conferencing.',
      title: 'IT services for small businesses and clinics | PC Bastler',
      meta: "IT for small businesses, clinics and guesthouses: hardware, a secured network, backups, ongoing care, digital signage and sound from one supplier.",
      lead: "Hardware, network, backups and care for small businesses, clinics and guesthouses. All from us, set up so that it works together.",
      cta: 'Advise me',
      rot: 'manage, back up, secure',
      features: [
        ['Support and care', 'Regular maintenance, [[servers|A computer that runs non-stop and holds shared files, backups or programs for the whole company.]] and help when something breaks.'],
        ['Backups and security', 'Local and cloud backups, with updates and access under control.'],
        [
          'Hardware and equipment',
          'Computers, laptops, monitors and networks: supplied, set up and handed over ready.',
        ],
        [
          'Video conferencing',
          'A meeting room with camera, microphones and display. One tap starts the meeting.',
        ],
      ],
      seg: {
        "title": "What do you run?",
        "lead": "Click the closest fit. We show what usually matters most for that kind of business.",
        "panelTitle": "What usually matters most",
        "cta": "Advise me",
        "know": [
          "Already know what you need?",
          "Tick it in the form"
        ],
        "cards": [
          {
            "name": "Accommodation and food service",
            "examples": "guesthouses, hotels, apartments, hostels, restaurants, cafés and bars",
            "icon": "bed-double",
            "chips": [
              0,
              3,
              5,
              6
            ],
            "items": [
              [
                "Guest Wi-Fi",
                "fast, stable, separate from your network"
              ],
              [
                "Signage and menus",
                "in the lobby, at reception or by the entrance"
              ],
              [
                "Music",
                "by zone, controlled from a phone"
              ],
              [
                "Regular check-ups",
                "of hardware and systems, not just before the season"
              ]
            ]
          },
          {
            "name": "Health and services",
            "examples": "clinics, surgeries, hairdressers, salons and fitness studios",
            "icon": "hand-heart",
            "chips": [
              0,
              1,
              3,
              5
            ],
            "items": [
              [
                "Data backups",
                "clients, bookings and documents"
              ],
              [
                "Waiting-room Wi-Fi",
                "fast, stable, separate from the surgery"
              ],
              [
                "Announcements and a screen",
                "in the waiting room or at reception"
              ],
              [
                "Accounts and access",
                "when a colleague joins or leaves"
              ],
              [
                "IT equipment",
                "computers, printers and readers for a surgery or salon"
              ],
              [
                "Meeting room with video calls",
                "camera, microphones and a display for meetings and training"
              ]
            ]
          },
          {
            "name": "Offices and firms",
            "examples": "offices, accountants, law firms, design practices and trades",
            "icon": "office-chair",
            "chips": [
              0,
              1,
              2,
              3,
              4
            ],
            "items": [
              [
                "Computer care",
                "updates, e-mail, Microsoft 365"
              ],
              [
                "Backups",
                "local, in the cloud, and your own cloud on a [[NAS|A small home or office server full of drives. It holds backups and shared files, and you can reach them from outside too.]]"
              ],
              [
                "Wi-Fi and network",
                "fast and stable across the office"
              ],
              [
                "Meeting room",
                "camera, microphones, display"
              ],
              [
                "New equipment",
                "we choose it, set it up and hand it over ready"
              ]
            ]
          },
          {
            "name": "Shops and premises",
            "examples": "shops, showrooms, workshops, warehouses and small production sites",
            "icon": "store",
            "chips": [
              1,
              2,
              3,
              5
            ],
            "items": [
              [
                "Network across the premises",
                "even where the signal falls short today"
              ],
              [
                "Signage with your offer",
                "you change it from a phone or computer"
              ],
              [
                "Equipment in the shop",
                "computers and printers"
              ],
              [
                "Backups",
                "so orders and documents are not lost"
              ]
            ]
          },
          {
            "name": "Home and self-employed",
            "examples": "family homes, home offices and small businesses run from home",
            "icon": "house",
            "chips": [
              1,
              2,
              3
            ],
            "items": [
              [
                "Photo and document backups",
                "so nothing gets lost"
              ],
              [
                "A new laptop",
                "we move your data and set everything up"
              ],
              [
                "Wi-Fi at home",
                "fast and stable across the whole house"
              ],
              [
                "Help when something breaks",
                "quick and in plain language"
              ]
            ]
          }
        ],
        "other": {
          "name": "Something else",
          "examples": "Not a match? Tell us what you run and what slows you down.",
          "text": "Tell us what you run and what slows you down. We will suggest where to start.",
          "cta": "Describe your situation"
        }
      },
      formChips: {
        "legend": "What interests you (optional)",
        "list": [
          "Care and support",
          "Backups",
          "Hardware",
          "Network and Wi-Fi",
          "Video conferencing",
          "Digital signage",
          "Audio"
        ]
      },
      casesTitle: "When to get in touch",
      casesLead: "It usually starts with one of these situations.",
      cases: [
        [
          "You are opening a new site",
          "We set up computers and printers, guest Wi-Fi and backups before you open. On opening day you just open the door."
        ],
        [
          "The equipment is a mix and nobody knows what is where",
          "We go through what you have, what needs replacing and what only needs updating. You get an overview and an order of steps, not a shopping list drawn up blind."
        ],
        [
          "Guests complain about the Wi-Fi",
          "We cover the whole building and keep the [[guest network|A separate Wi-Fi for guests. It gets them onto the internet but not to your computers, till or files.]] apart from yours. In season it holds up with a full house."
        ],
        [
          "The person who handled IT is leaving",
          "We collect the access details, accounts and settings and take over the care. The business stops depending on one person."
        ],
        [
          "A new branch opens or the season is close",
          "We prepare the new space the same way as the first. Before the season we check the hardware and systems so everything is ready."
        ],
        [
          "Meetings keep breaking up on video calls",
          "We set up a meeting room with a camera, microphones and a display. One tap starts the call, and the other side hears everyone at the table clearly."
        ]
      ],
      together: {
        "title": "Everything from one supplier",
        "open": "Behind most of these situations sits the same thing: hardware, network and backups from different people that nobody tied together. They should work as one whole.",
        "mark": "work as one whole",
        "body": [
          "Buy the computers in one shop, leave the Wi-Fi to another company and the backups to a third, and each solves its own part. Nobody is responsible for making it all work together. The printer cannot see the network, a new laptop never makes it into the backup, and when something breaks the suppliers point at each other.",
          "When we set it up, we choose things that fit together and configure them in one go. You do not assemble or reconcile anything. When something fails, you call one number.",
          "It saves time and budget. You do not buy a device that does not suit the rest, and you do not pay several firms for failing to agree."
        ],
        "points": [
          "Everything works together",
          "One number to call",
          "Time and budget"
        ]
      },
      trust: {
        "title": "IT security is part of a good reputation",
        "lead": "When things work together, they can also be protected properly. And customers and patients now expect it of you. A guest leaves payment details at a guesthouse. A patient tells a clinic more than anyone else. When a company’s computers get locked or a fraudulent message goes out from its e-mail, customers and the owner both remember.",
        "layers": [
          [
            "Up-to-date hardware and software",
            "A computer without updates is the easiest way in. We replace what no longer gets [[patches|Fixes for security flaws that the maker ships in updates. An old system no longer gets them, which leaves it open.]] and keep the rest current."
          ],
          [
            "A secured network",
            "Guests get their own Wi-Fi, separate from your devices, and you reach the company from outside through a [[VPN|A secured tunnel over the internet into your network. From outside you connect as if you were sitting in the office.]]."
          ],
          [
            "Backups that work",
            "Local and in the cloud, with a demonstration that restoring works."
          ],
          [
            "Regular care",
            "Updates, accounts and access do not pile up. When an employee leaves, their access ends."
          ]
        ],
        "note": "Total security does not exist. We do what lowers the risk and shortens the time when something breaks."
      },
      av: {
        "title": "Digital signage and sound",
        "lead": "With the basics in order, you can add what guests see and hear. They notice right away that someone looks after the place. We set up digital signage and sound and connect them to your network.",
        "blocks": [
          {
            "name": "Digital signage",
            "rows": [
              [
                "Reception",
                "notices, opening hours, who is where"
              ],
              [
                "Lobby",
                "welcome, programme, tips for trips"
              ],
              [
                "Restaurant and bar",
                "daily menu and specials"
              ],
              [
                "Shop or venue",
                "an offer you change by the day"
              ]
            ],
            "note": "You change the content yourself from a phone or computer. We choose the display, mount, wiring and the content software."
          },
          {
            "name": "Audio",
            "rows": [
              [
                "Music",
                "in the lobby, restaurant and on the terrace, each zone separately"
              ],
              [
                "Meeting room",
                "microphones and speakers for video calls"
              ],
              [
                "Announcements",
                "in a waiting room or at reception"
              ],
              [
                "Control",
                "from a phone or a wall controller"
              ]
            ],
            "note": "We place the speakers to suit the room so the sound is even and does not drown out conversation."
          }
        ]
      },
      stepsTitle: 'How it goes',
      steps: [
        ['Advice', 'You tell us what slows you down and what you use today. We suggest where to start.'],
        ['Hardware', 'We supply what is needed, set it up and hand it over ready.'],
        ['Backups', 'We set up backups, both local and to the cloud.'],
        ['Care', 'After that we handle maintenance and help when something breaks.'],
      ],
      mark: 'Leave the IT to us.',
      story: [
        'Monday morning, the printer will not print, someone has lost their e-mail password, and everyone looks at the one person who “knows a bit about this”. In a small business it is often the owner. At a doctor’s office the nurse, at a guesthouse whoever is at reception.',
        'Your work is the patient, the guest or the customer. Leave the IT to us.',
        'For small businesses, doctors’ offices, restaurants, guesthouses and small hotels we supply and set up hardware, put local and [[cloud|Storage on the internet, in a data centre outside your business. A backup there survives a fire or a stolen computer.]] backups in place, and prepare [[Microsoft 365|Microsoft’s office apps as a subscription: business e-mail, Word, Excel, Teams and OneDrive storage.]] or a meeting room with video conferencing. After that we look after maintenance, updates and access, and help when something breaks.',
        'You never notice IT that works, because it works without trouble.',
        'We help households and people who work from home too. We back up photos and documents, move your data to a new laptop, for your parents say, and set everything up. We repair a slow or broken computer and get Wi-Fi working across the whole house.',
      ],
    },
  },
  contact: {
    title: 'Contact',
    lead: 'Call, message us on WhatsApp or fill in the form.',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    map: 'Open in maps',
  },
};
