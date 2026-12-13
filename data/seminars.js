// Edit this list to add seminars (date format: YYYY-MM-DD). Future dates appear under Upcoming Seminars automatically.
window.MAVI_SEMINARS = [
  {
    "date": "2026-11-24",
    "time": "1:00–2:00pm",
    "title": "Planning with World Models",
    "speaker": "Amir Bar",
    "affiliation": "Imperial College London and AMI Labs",
    "location": "2.415 - Active Learning Studio, Sloane Robinson Building, Cattle Market Rd, Bristol BS1 6AZ",
    "bio": "Amir Bar is an Assistant Professor at Imperial College London and a founding member of AMI Labs. Previously, he was a Research Scientist and Postdoctoral Researcher at FAIR after completing his PhD at Tel Aviv University. Amir is a recipient of the Blavatnik PhD Award, a CVPR 2025 Best Paper Honorable Mention Award, and an ICLR 2026 World Models Workshop Outstanding Paper Award. His work on video models also won the Ego4D CVPR 2022 PNR Challenge. Before beginning his PhD, Amir led the AI team at Zebra Medical Vision, which was later acquired, and developed multiple FDA-approved algorithms that are currently used in clinical practice worldwide.",
    "abstract": "Capable agents can plan by imagining the consequences of different actions, evaluating their outcomes, and choosing those most likely to achieve their goals. This idea dates back at least to the 1940s in psychology and has since been studied across control theory, neuroscience, robotics, and reinforcement learning. More recently, advances in deep learning have enabled world models that learn to predict the consequences of actions directly from raw sensory observations, such as pixels. However, learning a world model is only part of the challenge: how can we effectively use it for planning? In this talk, I will present our recent progress on planning with learned world models, exploring three complementary approaches: (1) learning compact, low-dimensional action spaces to make planning more tractable, (2) developing better planners that exploit the differentiable structure of world models, and (3) introducing hierarchical representations to simplify long-horizon planning.",
    "photos": [
      "2026-11-24-amir-bar-1.jpg",
      "2026-11-24-amir-bar-2.jpg",
      "2026-11-24-amir-bar-3.jpg"
    ]
  },
  {
    "date": "2026-10-27",
    "time": "2:00–3:00pm",
    "title": "The World Around the Action: Reconstruction, dynamics and the rules of interaction from egocentric experience",
    "speaker": "Henry Howard-Jenkins",
    "affiliation": "Meta Reality Labs",
    "location": "4.710 - Active Learning Studio, Sloane Robinson Building, Cattle Market Rd, Bristol BS1 6AZ",
    "bio": "Henry Howard-Jenkins is a Research Scientist at Meta Reality Labs Research in London, working on egocentric 3D perception, generative reconstruction and world models for robotic action.",
    "abstract": "Action models are improving rapidly with scale, raising a natural question: if end-to-end policies can map observations directly to actions, what value remains in explicitly reconstructing the world? Reconstruction can instead be understood not as an alternative to action learning, but as its complement. Recent work in egocentric 3D perception spans a progression from metric object localisation and generative shape reconstruction to adaptive geometry and persistent object identity across repeated, unaligned observations. These representations let us study human activity not as isolated trajectories, but in relation to the persistent objects and environments that make it possible. However, geometry alone doesn't tell us how an object works, what it is for, or how it should be used. This functional knowledge can be modelled explicitly, as operational rules governing an object's behaviour, or more implicitly through world-action models learned from videos of people interacting with the world.",
    "photos": [
      "2026-10-27-henry-howard-jenkins-1.jpg",
      "2026-10-27-henry-howard-jenkins-2.jpg"
    ]
  },
  {
    "date": "2026-09-15",
    "time": "2:00–3:00pm",
    "title": "Toward Human-Centered Egocentric Intelligence",
    "speaker": "Yuqian Fu",
    "affiliation": "KAUST",
    "location": "Online",
    "bio": "Yuqian Fu is a Postdoctoral Researcher at KAUST. She previously worked as a Postdoctoral Researcher at ETH Zurich and a Research Scientist at INSAIT, and received her Ph.D. from Fudan University in 2023. Her current research focuses on egocentric learning and human-centered visual intelligence, with interests in robust egocentric perception, long-term video understanding, and embodied intelligence. She has published 40+ papers in leading AI and computer vision venues, including CVPR, ICCV, ECCV, NeurIPS, ICLR, ICML, AAAI, and ACM Multimedia.",
    "abstract": "Egocentric vision offers a unique way to build AI systems that understand human experience and support people in the physical world. Reaching this goal requires more than conventional video understanding. These systems must work across diverse environments, remember information over long time periods, connect first-person observations to the surrounding world, and eventually interact with users and support embodied action.\n\nIn this talk, I will present our recent work toward human-centered egocentric intelligence. I will first discuss robust egocentric perception through EgoCross and EgoNight, which study cross-domain understanding, and EgoSound, which explores multimodal reasoning. I will then move to streaming video understanding and long-term memory, covering MEMO and ObjectStream, together with our ongoing EgoProbe benchmark for evaluating long-term and fine-grained memory. I will also present our work on cross-view grounding, including ObjectRelator and V²-SAM, which connect corresponding objects across egocentric and exocentric views.\n\nFinally, I will discuss emerging directions in interactive and embodied egocentric intelligence, including proactive assistance and the transfer of knowledge from human egocentric experience to VLAs. Together, these efforts move toward a longer-term vision of AI systems that can perceive, remember, interact, and act in the physical world."
  },
  {
    "date": "2026-08-04",
    "time": "2:00–3:00pm",
    "title": "Spatial Induction of 2D Generative Priors",
    "speaker": "Yingcong Chen",
    "affiliation": "Hong Kong University of Science and Technology (Guangzhou)",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "bio": "Yingcong Chen is an Assistant Professor and PhD supervisor in the Artificial Intelligence Thrust at the Hong Kong University of Science and Technology (Guangzhou). He is a recipient of the Young Scholars Program of a national talent program. He received his PhD from the Chinese University of Hong Kong and previously served as a postdoctoral researcher at the Massachusetts Institute of Technology. Over the years, he has been dedicated to research in computer vision, particularly visual generative models, and has published more than 80 papers in top-tier conferences and journals such as TPAMI, CVPR, ICCV, and ECCV. His research focuses on the foundations and applications of visual generative models. He has delivered oral presentations at top conferences multiple times as first author or corresponding author. His work has been selected as ESI Highly Cited Papers and received an ICCV 2023 Best Paper Nomination. He has also received the First Prize of the Natural Science Award from the China Society of Image and Graphics, the Scientific Progress Award from the Guangdong Association for Artificial Intelligence, and the Guangdong Industrial Software Science and Technology Award.",
    "abstract": "Pre-trained 2D generative models, trained on large-scale image data, implicitly encode rich knowledge of the 3D world in their weights, including object geometry, depth distribution, occlusion relationships, and material regularities. However, there remain gaps between these spatial priors and 3D vision tasks at three levels: representation, objective, and process, making direct transfer difficult. This talk focuses on how to systematically induce spatial intelligence from 2D generative priors. It proposes decomposing the induction mechanism into three independent dimensions: at the representation level, designing bridge representations compatible with 2D priors to enable cross-domain transfer; at the objective level, converting geometric correctness into differentiable optimization signals; and at the process level, replacing stochastic sampling with deterministic pathways to better match the requirements of perception tasks. The talk will analyze representative works in 3D object generation, camera-controllable video generation, depth and normal estimation, and related tasks, demonstrating the effectiveness of these three types of induction mechanisms. It will also discuss the boundaries and frontier directions of transferring 2D generative priors toward spatial intelligence."
  },
  {
    "date": "2026-07-30",
    "time": "1:30–2:30pm",
    "title": "CodeScaler: Scaling Code LLM Training and Test-Time Inference via Execution-Free Reward Models",
    "speaker": "Zhijiang Guo",
    "affiliation": "Hong Kong University of Science and Technology (Guangzhou)",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "bio": "Dr. Zhijiang Guo is an Assistant Professor at HKUST (GZ). His research investigates the fundamental questions of LLMs and Agentic AI. Prior to joining HKUST (GZ), Dr. Guo was a Senior Researcher at Huawei's Noah’s Ark Lab. Before that, he was a Postdoc at Cambridge. He earned his Ph.D. from SUTD, where he was also a visiting student at the University of Edinburgh. He has published papers in leading conferences and journals such as ICML, NeurIPS, ICLR, TAPMI, TACL, ACL, EMNLP, and NAACL, with several selected for Oral or Spotlight presentations. He was recognized as a Stanford/Elsevier Top 2% Scientists in 2025. He has served as an Area Chair (AC) for NeurIPS, ICML, ICLR, ACL, EMNLP, and NAACL, as well as a Senior Program Committee (SPC) member for AAAI and IJCAI. He has also been an Action Editor (AE) for the ACL Rolling Review and co-organized the FEVER workshop at ACL/EMNLP/EACL, and the AI for Math workshop at ICML.",
    "abstract": "In this talk, I will present CodeScaler, a novel framework designed to overcome the scalability bottlenecks of Reinforcement Learning from Verifiable Rewards (RLVR) in code generation. While traditional RLVR relies heavily on the availability of high-quality unit tests—which are often scarce or unreliable—CodeScaler introduces an execution-free reward model that scales both training and test-time inference. By leveraging carefully curated preference data, syntax-aware code extraction, and validity-preserving reward shaping, CodeScaler achieves significant performance gains, improving the Qwen3-8B-Base model by an average of +11.72 points across five benchmarks. Furthermore, CodeScaler functions as a highly efficient test-time scaling method, delivering performance comparable to execution-based approaches while reducing latency by 10×. I will discuss how this approach enables robust optimization on synthetic datasets without the need for test cases and its broader implications for enhancing reasoning capabilities in general domains."
  },
  {
    "date": "2026-03-16",
    "time": "12:00–1:00pm",
    "title": "Spatial AI: perception, memory and behavior in end-to-end trained robotic navigation",
    "speaker": "Christian Wolf",
    "affiliation": "Naver Labs Europe",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "bio": "Christian WOLF is Principal Scientist at Naver Labs Europe, where he leads the Spatial AI team. He is interested in AI for Robotics, in particular machine learning and embodied computer vision; large-scale learning of the capacity to perform high-level reasoning from visual observations, and the connections between machine learning and control. He is a member of the directing committee of French national research group GDR IASIS and co-leader of its topic \"Machine Learning\". He has supervised 18 defended PhD theses, is a regular area chair of NeurIPS, ICLR, ICML, CVPR, ICCV and ECCV and was an associate editor of IEEE-Transactions on PAMI from 2019 to 2025. From 2005 to 2021 he was associate professor (Maître de Conférences, HDR) at INSA de Lyon and LIRIS, a CNRS laboratory, where he was also the head of the AI chair / chair in Artificial Intelligence (the group). He received his MSc in computer science from TU Vienna, Austria, in 2000, and a PhD in computer science from INSA de Lyon, France, in 2003. In 2012 he obtained the habilitation diploma, also from INSA de Lyon. In the past he was also member of the scientific committee of GDR IA; member of the board of AI experts at the French national supercomputing cluster GENCI, and member of evaluation ANR committee \"Artificial Intelligence\" from 2019-2021 and ANR committee \"Interaction and Robotics\" from 2016-2018.",
    "abstract": "An important sub goal of AI is the creation of intelligent agents, which require high-level reasoning capabilities, situation awareness, awareness of the dynamics of the environment, and the capacity of robustly taking the right decisions at the right moments. In this talk we will cover the automatic learning of reasoning capabilities through large-scale training of deep neural networks from data, and we target different tasks involving fast, precise and smooth navigation of terrestrial robots. We will present solutions and describe key features: reinforcement learning, identifying accurate dynamical models for usage in simulation, the inclusion of geometric foundation models, and modelling long-term memory. We also present an in-depth analysis of the type of reasoning emerging in end-to-end trained agents. In particular, we study the presence of realistic dynamics which the agents learned for open-loop forecasting, and their interplay with sensing; the way the agents use latent memory to hold elements of the scene structure; and finally, their planning capabilities. Put together, we present experiments which paint a new picture on how using tools from computer vision and sequential decision making have led to new capabilities in robotics and control. We will also showcase the fleet of autonomous robots operated by Naver Labs Korea in Seoul in the world's first robot friendly building.",
    "photos": [
      "2026-03-16-wolf-derpanis-1.jpg"
    ]
  },
  {
    "date": "2026-03-16",
    "time": "11:00am–12:00pm",
    "title": "In Search of Universal Concepts",
    "speaker": "Kosta Derpanis",
    "affiliation": "York University",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "bio": "Kosta Derpanis received an Honours Bachelor of Science (BSc) degree in computer science from the University of Toronto, Canada, in 2000, and MSc (supervisors John Tsotsos and Richard Wildes) and PhD (supervisor Richard Wildes) degrees in Computer Science from York University, Canada, in 2003 and 2010, respectively. For his dissertation work, he received the Canadian Image Processing and Pattern Recognition Society (CIPPRS) Doctoral Dissertation Award 2010 Honourable Mention. Subsequently, he was a postdoctoral researcher in the GRASP Laboratory at the University of Pennsylvania under the supervision of Kostas Daniilidis. In 2012, he joined the Department of Computer Science at Ryerson University (now Toronto Metropolitan University, TMU), Toronto, as an Assistant Professor and was promoted early to Associate Professor in 2015. In 2021, he joined the Department of Electrical Engineering and Computer Science (EECS) at York University, as an Associate Professor. He holds a status-only appointment as an Associate Professor and Associate at the School of Graduate Studies (SGS), Department of Computer Science (DCS), University of Toronto, and is a Research Scientist at the Samsung AI Centre Toronto. Kosta has served as an Area Chair for CVPR 2021/2025, ECCV 2022/2024 and ICCV 2021/2023, and Program Chair for WACV 2024. He is currently an Area Editor for TPAMI and will also serve as a Program Chair for CVPR 2028. A complete list of his publications can be found on Google Scholar. His main research field of interest is computer vision with emphasis on learning video representations, human body modelling, generative modelling, and mechanistic interpretability. Google Scholar: https://scholar.google.ca/citations?user=3Br8x_gAAAAJ&hl=en.",
    "abstract": "Modern vision systems can recognize objects, actions, and scenes, and now even generate realistic imagery, yet we still do not know what they actually understand or how they reason. This talk asks a fundamental question: do neural networks organize visual knowledge around reusable concepts, and can we systematically uncover them?\n\nIn the first part, I introduce Video Transformer Concept Discovery (VTCD), the first framework for automatically identifying and ranking interpretable spatiotemporal concepts within video transformers through unsupervised analysis of their internal representations. VTCD reveals how models encode motion, objects, and interactions over time, and shows that many of these mechanisms emerge consistently across both supervised and self-supervised training, suggesting the presence of universal structures in video representations. We further demonstrate that these automatically discovered concepts can be leveraged for downstream tasks, such as zero-shot video object segmentation.\n\nIn the second part, I present Universal Sparse Autoencoders (USAEs), which extend this idea across models by learning a shared concept space capable of reconstructing activations from multiple pretrained networks simultaneously. USAEs uncover interpretable concepts common across architectures, datasets, and tasks by learning sparse representations in a fully unsupervised manner, aligning features ranging from low-level visual patterns to higher-level object and part representations, and enabling new forms of coordinated multi-model analysis.\n\nTogether, these works suggest that neural networks organize visual knowledge around reusable conceptual components. Discovering and aligning such concepts opens new directions for interpreting, comparing, and ultimately designing better vision systems, bringing us closer to understanding how modern AI systems perceive and reason about the world.",
    "photos": [
      "2026-03-16-wolf-derpanis-1.jpg"
    ]
  },
  {
    "date": "2026-02-24",
    "time": "2pm",
    "title": "Physical Inductive Biases for World Models",
    "speaker": "Ayush Tewari",
    "affiliation": "University of Cambridge",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "abstract": "Recent advances in world models for vision have been driven largely by powerful 2D generative models that predict future scene states from visual observations and planned actions, often with little or no built-in knowledge of 3D geometry or physical dynamics. In this talk, I will discuss why physical inductive biased, such as explicit 3D structure, remain essential for world modelling. I will present recent work showing how incorporating geometric and physical priors into learned models leads to more generalisable behaviour, significantly more efficient inference, and better control over predictions.",
    "photos": [
      "2026-02-24-ayush-tewari-1.jpg",
      "2026-02-24-ayush-tewari-2.jpg",
      "2026-02-24-ayush-tewari-3.jpg"
    ]
  },
  {
    "date": "2025-12-02",
    "time": "2pm",
    "title": "Building Worlds to Evaluate Wheels",
    "speaker": "Aniruddha Kembhavi",
    "affiliation": "Wayve",
    "location": "1.1S Peel Lecture Theatre, Geographical Sciences (South Building), University Road, Bristol, BS8 1SS",
    "abstract": "Wayve has been pioneering a scalable, end-to-end approach to autonomous driving—one that learns to drive from a large corpus of driving data. In this talk, I will describe how our end-to-end AI systems learn to perceive, plan, and control directly from experience, and how this approach is transforming the development of self-driving technology. A central challenge in advancing real-world autonomy is evaluation at scale. While real-world driving remains the ultimate test of safety and performance, it is costly, logistically constrained, and increasingly data-inefficient. As autonomous systems improve and visible errors become rarer, the miles required to obtain statistically meaningful results grow dramatically—yet most of those miles are uneventful, offering little insight into rare, safety-critical behavior. To overcome this, we are building virtual worlds that can meaningfully evaluate wheels—environments that combine simulation, data-driven modeling, and machine learning to probe autonomy in rich, scalable, and safety-critical ways. Finally, I will explore the emerging role of language in autonomous driving—from improving interpretability and reasoning to enabling natural interfaces and long-horizon planning. Together, these advances point toward a future where self-driving systems can not only act intelligently, but also explain, generalize, and learn continuously from the world around them.",
    "photos": [
      "2025-12-02-aniruddha-kembhavi-1.jpg",
      "2025-12-02-aniruddha-kembhavi-2.jpg",
      "2025-12-02-aniruddha-kembhavi-3.jpg",
      "2025-12-02-aniruddha-kembhavi-4.jpg"
    ]
  },
  {
    "date": "2025-10-27",
    "time": "2pm",
    "title": "From Pixels to 3D Motion, Modeling the Physical Natural World from Images",
    "speaker": "Elliott (Shangzhe) Wu",
    "affiliation": "University of Cambridge",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "abstract": "Pixel-based generative models nowadays excel at producing visually compelling images and videos, yet they often struggle to preserve underlying physical properties such as shape, motion, and material. Bridging visual and physical modeling could unlock tremendous opportunities across real-world engineering applications, from robotics, interactive VR, design, and manufacturing, to scientific domains such as biological and medical analysis. Inferring physically grounded 3D motion and dynamics from pixels thus becomes a key stepping stone toward these goals. In this talk, I will present our recent efforts on developing data-driven methods for recovering 3D shape and motion from 2D images and videos, in both unsupervised and supervised settings. The resulting model turns a single image of a natural object, including wildlife, into an animatable 3D asset instantly in a feed-forward fashion, enabling efficient and controllable 3D animation for entertainment and analysis.",
    "photos": [
      "2025-10-27-elliott-wu-1.jpg",
      "2025-10-27-elliott-wu-2.jpg",
      "2025-10-27-elliott-wu-3.jpg",
      "2025-10-27-elliott-wu-4.jpg"
    ]
  },
  {
    "date": "2025-10-21",
    "time": "2pm",
    "title": "Video Human Action Understanding",
    "speaker": "François Brémond",
    "affiliation": "Inria Sophia Antipolis - Méditerranée",
    "location": "1.06, Queens Building, University Walk, BS8 1TR",
    "abstract": "In this talk, we will explore how action recognition can be applied to human monitoring by analyzing video streams. Existing work has either focused on simple activities in real-life scenarios or on recognizing more complex activities (in terms of visual variability) in hand-clipped videos with well-defined temporal boundaries. However, there remains a gap in methods capable of retrieving multiple instances of complex human activity in a continuous (untrimmed) video flow in real-world settings. We will first present various techniques for detecting and tracking individuals in different environments. We will discuss various modalities, such as skeleton, optical flow, and emotion recognition, that can aid in the activity recognition process. We will then review state-of-the-art models for activity recognition and detection, including those using self-attention, transformers, and different pre-training methods. We will also cover specific cases of activity detection, such as video anomaly detection using weakly-supervised methods. Then, we will discuss several new techniques for recognizing Activities of Daily Living (ADLs) using video cameras. The proposed activity monitoring approaches will be illustrated through several home-care application datasets, including Toyota SmartHome, NTU-RGB+D, Charades, and Northwestern UCLA. This comprehensive talk will provide a thorough understanding of the current state and future directions of action detection for human monitoring in various real-world contexts.",
    "photos": [
      "2025-10-21-francois-bremond-1.jpg",
      "2025-10-21-francois-bremond-2.jpg",
      "2025-10-21-francois-bremond-3.jpg",
      "2025-10-21-francois-bremond-4.jpg"
    ]
  },
  {
    "date": "2025-07-22",
    "time": "11am",
    "title": "Hyperbolic deep learning",
    "speaker": "Pascal Mettes",
    "affiliation": "University of Amsterdam",
    "location": "Fry Building, G.13, Woodland Road, Bristol BS8 1UG",
    "abstract": "From linear layers and convolutions to self-attention, deep learning is implicitly Euclidean. But should it be? In this talk, I will dive into hyperbolic geometry for deep learning in computer vision. Hyperbolic learning is the key to unlocking hierarchical learning and making deep learning more robust. In the talk, I will place an emphasis on vision-language models, where hyperbolic embeddings are key for vision-language alignment. Lastly, I will dive into the many opportunities for hyperbolic learning in video understanding and how to get started in this field with our survey, tutorials, and software library.",
    "photos": [
      "2025-07-22-pascal-mettes-1.jpg",
      "2025-07-22-pascal-mettes-2.jpg",
      "2025-07-22-pascal-mettes-3.jpg",
      "2025-07-22-pascal-mettes-4.jpg"
    ]
  },
  {
    "date": "2025-05-29",
    "time": "2pm",
    "title": "Learning to interact by learning to predict",
    "speaker": "Xi Wang",
    "affiliation": "ETH Zurich",
    "location": "Fry Building, G.13, Woodland Road, Bristol BS8 1UG",
    "abstract": "Research in artificial intelligence continues to advance quickly and outperforms humans in many tasks, making its way into our daily lives. However, beneath their superior performance, current technologies, limited in how to perceive, process, and understand our visual world, struggle with understanding and interacting with people. These issues raise the core question of my research: How do we build intelligent systems that can interact with people and offer assistance naturally and seamlessly? In this talk, I will present our works following the learn-to-predict paradigm through an egocentric perspective.",
    "photos": [
      "2025-05-29-xi-wang-1.jpg",
      "2025-05-29-xi-wang-2.jpg",
      "2025-05-29-xi-wang-3.jpg",
      "2025-05-29-xi-wang-4.jpg"
    ]
  },
  {
    "date": "2025-04-29",
    "time": "2pm",
    "title": "Visual Pre-training with Limited Synthetic Data",
    "speaker": "Hirokatsu Kataoka",
    "affiliation": "AIST and University of Oxford",
    "location": "Fry Building, LG.20, Woodland Road, Bristol BS8 1UG",
    "abstract": "It was an established fact that learning representations were acquired by \"human-annotated labels\" from \"large amount of real data\". The trained models were additionally fine-tuned and applied to each visual task. However, recent problems with large-scale datasets are: (i) biased datasets could lead to e.g., gender and racial discrimination, (ii) suspension of public dataset access due to offensive labels, (iii) ethically problematic images are mixed in a large-scale dataset. As long as a large-scale dataset consisting of real images are used, the situation is endlessly problematic. Here, a recent study reveals that a learning strategy even with very few real images and supervision from a mathematical formula successfully acquires a learned representation of how to see the real world. Moreover, a pre-trained model with artificially generated data outperformed ImageNet-21k pre-training and was found to acquire higher robustness. Thus, it is clear that self-supervised learning (SSL), formula-driven supervised learning (FDSL), and synthetic training in the very limited data setting can also develop a DNN model with high accuracy and safety. Moreover, in the era of foundation models, while these critical issues remain unresolved, there's growing attention on how pre-training can be achieved with very limited data, whether it's possible with synthetic images or generative models without any real images, and how adaptation can be carried out using zero/one/few-shot or very limited data. Although these topics have not yet attracted much attention in the computer vision field, these research topics must be focused on since they are expected to be a means to replace learning with real data and resolve ethical issues in the future. (Ref.: https://hirokatsukataoka16.github.io/CVPR-2024-LIMIT/)",
    "photos": [
      "2025-04-29-hirokatsu-kataoka-2.jpg",
      "2025-04-29-hirokatsu-kataoka-3.jpg",
      "2025-04-29-hirokatsu-kataoka-4.jpg",
      "2025-04-29-hirokatsu-kataoka-1.jpg"
    ]
  },
  {
    "date": "2025-04-01",
    "time": "2pm",
    "title": "High-Level Geometry Informed Video Understanding",
    "speaker": "Hubert Shum",
    "affiliation": "Professor of Visual Computing at Durham University",
    "location": "Wills Memorial Building, 1.11, Old Council Chambers",
    "abstract": "Video understanding is a challenging task due to its high dimensionality and the complex, entangled spatio-temporal context. Traditional pixel-based approaches are often inefficient and struggle to extract the core contextual information effectively. In this seminar, I will introduce high-level geometric features, such as bounding boxes and human skeletal representations, for video analysis and explain how they reduce computational complexity, improve model generalizability, and facilitate the identification of relevant patterns. Furthermore, I will explore how incorporating geometric concepts into video analysis improves the interpretability, privacy, and fairness of deep learning models. These advancements enable the application of video-based deep learning models in healthcare, such as predicting Parkinson’s disease and cerebral palsy."
  },
  {
    "date": "2025-03-28",
    "time": "1pm",
    "title": "Bridging Physics and AI",
    "speaker": "He Wang",
    "affiliation": "Associate Professor in Computer Science at University College London",
    "location": "Wills Memorial Building, 1.11, Old Council Chambers",
    "abstract": "Bridging Physics and AI - Learning Pedestrian Dynamics from Video Data.\nDeep neural networks (DNNs) have rapidly transformed many fields, often replacing traditional explicit models despite their \"black box\" nature. However, explicit models encapsulate valuable human knowledge, and rather than discarding them, a powerful research trend has emerged: combining them with DNNs. Initially applied to fluid dynamics in 2016, this approach—now known as AI for Science—has since expanded across disciplines.\nIn this talk, I will demonstrate how physics-informed deep learning extends far beyond solving physics problems. I will showcase how we leverage this approach to analyse pedestrian dynamics from video data, tackling some of the most challenging real-world scenarios, including ultra-dense crowds where the risk of crushes is high. By fusing physics with AI, we uncover deeper insights and push the boundaries of what’s possible in modelling complex human behaviours."
  },
  {
    "date": "2025-03-21",
    "time": "1pm",
    "title": "Three Elements to AI that Gets the Job Done",
    "speaker": "Derek Hoiem",
    "affiliation": "Professor in Computer Science at the University of Illinois at Urbana-Champaign",
    "location": "Wills Memorial Building, 1.11, Old Council Chambers",
    "abstract": "Despite amazing breakthroughs, AI is limited to an information retrieval and processing tool, making little parts of a job more efficient. What would it take to create AI that gets the whole job done?   I will talk about three key elements that are needed, laying out the major challenges and a few ways that my group is exploring them.",
    "photos": [
      "2025-03-21-derek-hoiem-1.jpg",
      "2025-03-21-derek-hoiem-2.jpg",
      "2025-03-21-derek-hoiem-3.jpg"
    ]
  },
  {
    "date": "2025-02-18",
    "time": "2pm",
    "title": "Towards Modeling, Tracking and Reconstructing 3D Hands in-the-wild",
    "speaker": "Rolandos Alexandros Potamias",
    "affiliation": "Postdoctoral Fellow at Imperial College London",
    "location": "Wills Memorial Building, 1.11, Old Council Chambers",
    "abstract": "Hands are essential tools for humans to act, interact, and communicate in nearly all daily activities, highlighting the critical need for precise modeling to achieve highly realistic virtual avatars. However, the complexity of hands, characterized by their scale, degrees of freedom, and versatility, poses significant challenges for current human-centered AI frameworks. These limitations are evident across various domains, including human motion models, generative image and video models, and 3D human reconstruction. In this talk, I will discuss the key challenges in 3D hand modeling and reconstruction and share our efforts to develop large-scale hand models to address these obstacles. I will also present our approach to real-time hand detection and our ongoing advancements in reconstructing 3D hands in real-world coordinates.",
    "photos": [
      "2025-02-18-rolandos-potamias-1.jpg",
      "2025-02-18-rolandos-potamias-2.jpg",
      "2025-02-18-rolandos-potamias-3.jpg",
      "2025-02-18-rolandos-potamias-4.jpg"
    ]
  },
  {
    "date": "2024-10-22",
    "time": "2pm",
    "title": "Learning to Model the World (and Yourself) from Vision",
    "speaker": "Vincent Sitzmann",
    "affiliation": "Assistant Professor at MIT EECS",
    "location": "Wills Memorial Building, 1.11, Old Council Chambers",
    "abstract": "In this talk, I will discuss recent publications from my group \nthat attempt at learning models of the world and the effect of the actions \nof an agent within that world self-supervised, solely via interaction. \nIn particular, I will discuss the potential and challenges of sequence \ngenerative models as a candidate for such a world model, the role of \ninductive biases using our recent work that discovers the kinematics of a \nrobot as an example, and finally a new research direction in which we \nattempt to discover the physical rules underlying our world without any \ninductive biases whatsoever.",
    "photos": [
      "2024-10-22-vincent-sitzmann-2.jpg",
      "2024-10-22-vincent-sitzmann-3.jpg",
      "2024-10-22-vincent-sitzmann-1.jpg",
      "2024-10-22-vincent-sitzmann-4.jpg"
    ]
  },
  {
    "date": "2024-09-17",
    "time": "2pm",
    "title": "Data-centric AI at test time",
    "speaker": "Liang Zheng",
    "affiliation": "Associate Professor, Australian National University",
    "location": "QITC Break Out Space, 1st Floor, 1 Catherdral Square",
    "abstract": "From a complementary perspective to model development, data-centric AI aims to improve and analyse data to better understand AI systems. While significant efforts have been made in understanding training data, this talk will introduce some attempts from my group analysing test data. Specifically, I will talk about how to evaluate the difficulty of the test data, or in other words, the model accuracy, in an unsupervised way, where some measurements of model responses are very useful to characterise model performance. Then, I will also introduce a new video format from which motions can be efficiently captured by existing action recognition networks. Finally, I will discuss a new way of prompting large language models, which is zero-shot, task-agnostic, and prompt-specific. I will conclude with perspectives of data-centric problems and AI workflows."
  },
  {
    "date": "2024-09-03",
    "time": "2pm",
    "title": "Computer Vision Technologies for Observing What You Want to See",
    "speaker": "Hideo Saito",
    "affiliation": "Professor, Keio University, Japan",
    "location": "G.09, Fry Building, Woodland Road, Bristol, BS8 1UG",
    "abstract": "Computer vision (CV) has a broad range of applications that help us overcome the spatial and temporal constraints limiting human observation. One technology that addresses spatial constraints is free-viewpoint image generation, which creates images as if captured from positions where a camera cannot physically be placed. This technique uses 3D models reconstructed through 3D vision technologies, allowing images to be rendered from any viewpoint using computer graphics (CG). The emergence of NeRF has significantly revitalized research in this area.\nOn the other hand, overcoming temporal constraints involves sensing and recognizing rapidly changing objects and accurately presenting their temporal dynamics. Sensing technologies for moving objects is crucial in this context, with the recent focus on advanced cameras such as event cameras.\nIn this talk, I will explore the history and latest developments in free-viewpoint image generation based on 3D vision technologies, as well as CV technologies that utilize event cameras for capturing high-speed phenomena, while also presenting examples from my recent research in these fields.",
    "photos": [
      "2024-09-03-hideo-saito-2.jpg",
      "2024-09-03-hideo-saito-1.jpg",
      "2024-09-03-hideo-saito-3.jpg"
    ]
  },
  {
    "date": "2024-07-30",
    "time": "2pm",
    "title": "Towards Open-world Long Video Understanding",
    "speaker": "Weidi Xie",
    "affiliation": "Shanghai Jiao Tong University",
    "location": "LG.02, Fry Building",
    "abstract": "Understanding videos has long been of great interest for the vision community. Comparing to the analysis on static images, the extra time axis introduces both challenges and opportunities. In this talk, I will discuss some of the recent works on long video understanding from our group, for example, visual-language alignment on instructional videos, grounded visual question answering on egocentric videos, retrieval-augmented video understanding, open-world instance tracking within videos, etc. For more information, please check the papers here: https://weidixie.github.io/research.htm",
    "photos": [
      "2024-07-30-weidi-xie-1.jpg",
      "2024-07-30-weidi-xie-2.jpg"
    ]
  },
  {
    "date": "2024-07-05",
    "time": "2pm",
    "title": "Multimodal Video Understanding and Generation",
    "speaker": "Dr Mike Z. Shou",
    "affiliation": "National University of Singapore",
    "location": "Fry Building, G.09,  Woodland Rd, Bristol BS8 1UG",
    "abstract": "Exciting progress has been made in multimodal video intelligence, including both understanding and generation, these two pillars in video. Despite being promising, several key challenges still remain. In this talk, I will introduce our attempts to address some of them. (1) For understanding, I will share All-in-one, which employs one single unified network for efficient video-language modeling, and EgoVLP, which is the first video-language pre-trained model for egocentric video. (2) For generation, I will introduce our study of efficient video diffusion models (i.e., Tune-A-Video, 4K GitHub stars) and long video generation (MagicAnimate, 10K GitHub stars). (3) Finally, I would like to discuss our recent explorations in unifying understanding and generation, from both the data and modeling perspectives.",
    "photos": [
      "2024-07-05-mike-shou-1.jpg",
      "2024-07-05-mike-shou-2.jpg"
    ]
  },
  {
    "date": "2024-05-21",
    "time": "2pm",
    "title": "Learning in Fine-Grained Visual Domains",
    "speaker": "Oisin Mac Aodha",
    "affiliation": "University of Edinburgh",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "abstract": "The visual concepts depicted in images from domains such as medicine, biodiversity monitoring, and biological imaging are inherently “fine-grained”. By this, we mean that distinct visual concepts may appear very similar to the untrained eye. Learning these subtle differences can be very challenging in low data regimes where expert annotations are not easily available. In this talk, I will provide an overview of recent research from my group on this topic. I will present work on learning 3D representations of images without requiring explicit 3D supervision, new methods for automatically discovering visual concepts in data, models for estimating the spatial distribution of fine-grained categories, and ongoing work to develop a new dataset for text-based retrieval of fine-grained visual concepts.",
    "photos": [
      "2024-05-21-oisin-mac-aodha-1.jpg",
      "2024-05-21-oisin-mac-aodha-2.jpg"
    ]
  },
  {
    "date": "2024-05-03",
    "time": "2pm",
    "title": "Building AI from the Ground Up",
    "speaker": "Jitendra Malik",
    "affiliation": "UC Berkeley",
    "location": "Coutts Lecture Theatre (3.31)",
    "abstract": "The talk will cover the latest in the sensorimotor road to artificial intelligence, including Prof Malik's group's leading efforts on learning to walk with vision, learning to manipulate objects and solving the loop in human pose estimation from single images in complex scenarios.",
    "photos": [
      "2024-05-03-jitendra-malik-2.jpg",
      "2024-05-03-jitendra-malik-3.jpg",
      "2024-05-03-jitendra-malik-1.jpg",
      "2024-05-03-jitendra-malik-4.jpg"
    ]
  },
  {
    "date": "2024-04-30",
    "time": "2pm",
    "title": "Improving model generalization with Generative AI and test-time training",
    "speaker": "Yannis Kalantidis",
    "affiliation": "NAVER LABS Europe",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "abstract": "Creating models that can effectively generalise across various tasks and adapt to test-time domain shifts is crucial. In my talk, I will introduce some of my latest work in improving generalization through Generative AI and test-time training. I'll explore the intriguing question: \"Do we still need real images for learning transferable visual representations?\" and present our work that studies the use of synthetic data by training models using only images generated by Generative AI models. Additionally, I'll demonstrate ways of effectively using these models to simulate test-time shifts such as changes in season, weather, or time of day, particularly for visual localization tasks, in order to improve model robustness to such known test-time shifts. The talk will conclude with our recent work on enhancing the robustness of Video Object Segmentation against test-time distribution shifts through test-time training.",
    "photos": [
      "2024-04-30-yannis-kalantidis-1.jpg",
      "2024-04-30-yannis-kalantidis-2.jpg",
      "2024-04-30-yannis-kalantidis-3.jpg"
    ]
  },
  {
    "date": "2024-04-11",
    "time": "12 noon",
    "title": "Scalable AI",
    "speaker": "Giuseppe Fiameni",
    "affiliation": "NVIDIA",
    "location": "1.11 (Old Council Chamber), Wills Memorial Building, Queen’s Rd, Bristol BS8 1RJ",
    "abstract": "Deep Neural Networks (DNNs) have witnessed remarkable advancements across diverse domains, continually scaling in size and training on increasingly expansive datasets. This progression has bestowed upon them the remarkable ability to swiftly adapt to novel tasks with minimal training data. However, the journey of training models comprising tens to hundreds of billions of parameters on vast datasets is anything but straightforward. This lecture is designed to offer comprehensive insights into the intricacies of training and deploying the most expansive neural networks.",
    "photos": [
      "2024-04-11-giuseppe-fiameni-2.jpg",
      "2024-04-11-giuseppe-fiameni-3.jpg",
      "2024-04-11-giuseppe-fiameni-4.jpg",
      "2024-04-11-giuseppe-fiameni-1.jpg"
    ]
  },
  {
    "date": "2024-02-27",
    "time": "2pm",
    "title": "Mining the Latent. A Tuning-Free Paradigm for Versatile Applications with Diffusion Models",
    "speaker": "Ye Zhu",
    "affiliation": "Princeton University",
    "location": "online",
    "abstract": "Diffusion Models, with their core design to model the distribution transition as a stochastic Markovian process, have become state-of-the-art generative models for data synthesis in computer vision. Despite its impressive generation performance, its high training cost has limited the number of research groups that are able to participate and contribute to the work, consequently hindering their downstream applications. In this talk, I will present a novel methodological paradigm to leverage the pre-trained diffusion models for versatile applications by a deep-dive understanding of their latent spaces from both theoretical and empirical perspectives. Specifically, we propose several tuning-free methods for data semantic editing [Zhu et al., NeurIPS 2023], data customization [Wang et al., ICLR 2024], and generalized unseen data synthesis [Zhu et al., arXiv 2024], all by mining the unique properties in the latent spaces, showing the great potential for versatile applications in an efficient and robust tuning-free manner."
  },
  {
    "date": "2024-01-30",
    "time": "5pm",
    "title": "Visual Intelligence for Autonomous Driving and Robotics",
    "speaker": "Yue Wang",
    "affiliation": "University of Southern California & Nvidia",
    "location": "online",
    "abstract": "Deep learning has demonstrated considerable success embedding images and more general 2D representations into compact feature spaces for downstream tasks like recognition, registration, and generation. Visual intelligence, however, is the missing piece needed for embodied agents to interact with their surrounding environments. To bridge the gap, my present efforts focus on building better visual intelligence with minimal supervision by leveraging geometry, appearance, motion, and any other cues that are naturally available in sensory inputs. In this talk, I will discuss my opinions and experiences towards building visual intelligence for autonomous driving and robotics. First, I will cover our recent work on designing efficient scene representations with geometry, motion, and semantics via self-supervision. Then, I will talk about our work on denoising Vision Transformer features. Finally, I will discuss our recent efforts using LLMs to inform continuous decision making."
  },
  {
    "date": "2023-11-21",
    "time": "2pm",
    "title": "Beyond Labels. From self- to language-supervised learning, and the 3D World",
    "speaker": "Iro Laina",
    "affiliation": "University of Oxford",
    "location": "QTIC breakout space, 1st floor, 1 Cathedral Square, Trinity St, Bristol BS1 5TE",
    "abstract": "Over the past few years, significant progress has been made to limit the amount of manual annotations required to train models for computer vision tasks. Self-supervised models and generalist (foundation) models have proven extremely powerful on multiple existing benchmarks and have paved the way towards new applications. In this talk, I will discuss our past and current efforts in the domains of self-supervised and language-supervised learning, focusing on understanding how visual concepts are represented in such models and how we can leverage these to extract meaningful information from images, for example segmenting objects. Finally, I will discuss how semantic information and priors in the 2D domain can be lifted to the 3D domain via neural rendering.",
    "photos": [
      "2023-11-21-iro-laina-2.jpg",
      "2023-11-21-iro-laina-1.jpg"
    ]
  },
  {
    "date": "2023-10-31",
    "time": "2pm",
    "title": "Bridging Neural and Symbolic Methods for SpatialAI",
    "speaker": "Krishna Murthy Jatavallabhula",
    "affiliation": "MIT CSAIL",
    "location": "online",
    "abstract": "Modern AI approaches have been on a scaling route: bigger models, datasets, and compute infrastructure have resulted in impressive performance in image and text processing. What do these mean for spatial perception, particularly in a robotics context? In this talk, I will (broadly) address two questions: (a) how do we leverage the advanced capabilities offered by large vision and language models for robot perception? (b) Is scaling enough? What other ingredients are we possibly missing? Much of the talk will revolve around (a), covering our recent work on building open-vocabulary 3D maps that may generally be employed across a broad class of robotics applications. Towards the end, we will also discuss (b), looking at promising avenues in the near- and long-term."
  },
  {
    "date": "2023-09-05",
    "time": "2pm",
    "title": "The Need for Budgeted Computation in Continual Learning",
    "speaker": "Adel Bibi",
    "affiliation": "University of Oxford",
    "location": "Bill Brown Design suite, side a, Queen’s Building, BS8 1TH",
    "abstract": "Continual learning literature is focused on learning from streams under limited access to previously seen data with no restriction on the computational budget. On the contrary, in this talk, we particularly study continual learning under budgeted computation in both offline and online settings. In offline settings, we study, at scale, various previously proposed components, e.g., distillation, sampling strategies, novel loss functions, for when the computational budget is restricted per time step. Moreover, in the online setting, we consider the computational budget through delayed real-time evaluations. That is to say, continual learners that are twice as expensive to train will end up having the model parameters updated half the number of times while being evaluated on every stream sample. Our experiments suggest that the majority of current evaluations were not carried fairly to account for normalized computation. Surprisingly, simple efficient methods outperform the majority of recently proposed, but computationally involved algorithms, in both online and offline. This observation holds on several datasets and experimental settings, i.e., class incremental, data incremental, time distributed settings. This hints that evaluations that do not factor the relative computation between methods can inadequately mislead to incorrect conclusions on the performance.",
    "photos": [
      "2023-09-05-adel-bibi-1.jpg",
      "2023-09-05-adel-bibi-2.jpg"
    ]
  },
  {
    "date": "2023-06-13",
    "time": "2pm",
    "title": "The Explanatory Multiverse: Maximising User Agency in Automated Systems",
    "speaker": "Edward Small",
    "affiliation": "Royal Melbourne Institute of Technology",
    "location": "1.11 OCC, Wills Memorial Building, BS8 1RJ",
    "abstract": "eXplainable Artifical Intelligence (XAI) is a new but fast-moving area in machine learning. Ultimately, the goal is to improve the experience of using black-box automated systems by allowing users to probe models for explanations of outcomes on three possible levels: explanation of the instance, explanation of the local behaviour, or explanations of the global behaviour. However, what constitutes a good and complete explanation is still an open problem. How do we extract these explanations? What information should be shown to the user, and what should be hidden? And how can we communicate this information effectively to give users true agency within the system? To this end, we have are investigating two aspects of XAI:\nAre the currently available tools in XAI fit for the layperson? Which types of people are susceptible to bad explanations that can initiate unwarranted trust in a system? https://arxiv.org/pdf/2303.00934.pdf\nGiven that changing an outcome takes time and effort on the part of the user, how can we maximise the likelihood that a user can achieve a counterfactual given that a path defined at time t=0 may become infeasible or more challenging at t>0? https://arxiv.org/pdf/2306.02786.pdf\nWe therefore introduce the concept of an explanatory multiverse that attempts to capture all possible paths to a desired (or all desired) outcomes. We introduce a framework in order to directly compare the geometry of these paths in order to generate addional paths that maximise user-agency under (potentially) imperfect information at t=0."
  },
  {
    "date": "2023-06-06",
    "time": "2pm",
    "title": "Machine Learning for 3D Content Creation",
    "speaker": "Jun Gao",
    "affiliation": "University of Toronto",
    "location": "online",
    "abstract": "With the increasing demand for creating large-scale 3D virtual worlds in many industries, there is an immense need for diverse and high-quality 3D content. Machine learning is existentially enabling this quest. In this talk, I will discuss how looking from the perspective of combining differentiable iso-surfacing with differentiable rendering could enable 3D content creation at scale and make real-world impact. Towards this end, we first introduce a differentiable 3D representation based on a tetrahedral grid to enable high-quality recovery of 3D mesh with arbitrary topology. By incorporating differentiable rendering, we further design a generative model capable of producing 3D shapes with complex textures and materials for mesh generation. Our framework further paves the way for innovative high-quality 3D mesh creation from text prompt leveraging 2D diffusion models, which democratizes 3D content creation for novice users."
  },
  {
    "date": "2023-05-09",
    "time": "2pm",
    "title": "Inhabiting the virtual",
    "speaker": "Siyu Tang",
    "affiliation": "ETH Zürich",
    "location": "1.11 Old Council Chamber, Wills Memorial Building",
    "abstract": "Simulating human behavior and interactions within various environments is crucial for numerous applications, including generating training data for machine learning algorithms, creating autonomous agents for interactive applications like augmented and virtual reality (AR/VR) or computer games, guiding architectural design decisions, and more. In this talk, I will discuss our previous and ongoing research efforts dedicated to modeling and synthesizing digital humans, with the ultimate goal of enabling them to exhibit spontaneous behavior and move autonomously in a digital environment. A key aspect of our work, which I will highlight during the talk, is the development of the Guided Motion Diffusion model. This approach generates high-quality and diverse human motion based on textual prompts and spatial constraints, such as motion trajectories and obstacles. Through a detailed exploration of our research, I will illustrate how these techniques can be applied to various scenarios, ultimately enriching and enhancing the realism of digital human behaviors across multiple domains.",
    "photos": [
      "2023-05-09-siyu-tang-1.jpg",
      "2023-05-09-siyu-tang-2.jpg",
      "2023-05-09-siyu-tang-3.jpg"
    ]
  },
  {
    "date": "2023-03-21",
    "time": "2pm",
    "title": "DreamBooth. Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation",
    "speaker": "Nataniel Ruiz",
    "affiliation": "Boston University",
    "location": "online",
    "abstract": "We present a new approach for personalization of text-to-image diffusion models. Given few-shot inputs of a subject, we fine-tune a pretrained text-to-image model to bind a unique identifier with that specific subject such that we can synthesize fully-novel photorealistic images of the subject contextualized in different scenes. By leveraging the semantic prior embedded in the model with a new autogenous class-specific prior preservation loss, our technique enables synthesizing the subject in diverse scenes, poses, views, and lighting conditions that do not appear in the reference images. We apply our technique to several previously-unassailable tasks, including subject recontextualization, text-guided view synthesis, appearance modification, and artistic rendering (all while preserving the subject's key features). We also show diverse new applications of our work undertaken by users that span from creating personalized AI avatars to generating novel art pieces by guiding the network using finetuning."
  },
  {
    "date": "2023-02-21",
    "time": "2pm",
    "title": "Learning to see in the wild. Should SSL be truly unsupervised",
    "speaker": "Pedro Morgado",
    "affiliation": "University of Wisconsin-Madison",
    "location": "online",
    "abstract": "Self-supervised learning (SSL) aims to eliminate one of the major bottlenecks in representation learning - the need for human annotations. As a result, SSL holds the promise to learn representations from data in the wild, i.e., without the need for curated and static datasets. However, can current self-supervised learning approaches be effective in this setup? In this talk, I will show that the answer is no. While learning in the wild, we expect to see a continuous stream of potentially non-IID data. Yet, state-of-the-art approaches struggle to learn from such data distributions. They are inefficient (both computationally and in terms of data complexity), exhibit signs of forgetting, incapable of modeling dynamics, and result in inferior representation quality. The talk will introduce our recent efforts in tackling these issues."
  },
  {
    "date": "2023-02-09",
    "time": "3pm",
    "title": "Self-supervised Learning from images, videos and augmentations",
    "speaker": "Yuki Asano",
    "affiliation": "University of Amsterdam",
    "location": "G.02, 1 Cathedral Square",
    "abstract": "In this talk I will talk about pushing the limits of what can be learnt without using any human annotations. After a first overview of what self-supervised learning is, we will first dive into how clustering can be combined with representation learning using optimal transport ([1] @ ICLR'20), a paradigm still relevant in current SoTA models like SwAV/DINO/MSN. Next, I will show how self-supervised clustering can be used for unsupervised segmentation in images ([2] @CVPR'22) and for videos (unpublished research). Finally, we analyse one of the key ingredients of self-supervised learning, the augmentations. Here, I will show that it is possible to extrapolate to semantic classes such as those of ImageNet or Kinetics using just a single datum as visual input when combined with strong augmentations and a pretrained teacher ([3] @ICLR'23)."
  },
  {
    "date": "2023-01-24",
    "time": "2pm",
    "title": "Getting the Most of Casual Visual Capture",
    "speaker": "Mohamed Sayed",
    "affiliation": "University College London",
    "location": "G.02, 1 Cathedral Square",
    "abstract": "When capturing images and video with a camera, there are many ways the capture could be ruined. The camera may be out of focus or be in the wrong place, the images may be blurry, or the subjects of interest could be out of frame. Not only do these errors result in footage of low aesthetic quality, but downstream vision tasks may suffer from reduced accuracy when trying to understand the world through subpar glasses. While the camera operator is usually to blame for these errors, they are not always voluntary. The user may be inexperienced, unable to set the correct settings and accurately position and orient their camera for optimal capture. In other cases, the user is simply preoccupied and unable to focus on deliberate and attention-consuming capture without compromising on another priority - their safety or enjoyment. In this work, we aim to make the most of subpar capture. We first tackle the problem of recovering object detection accuracy under ego-induced motion blur. We then take on the challenge of actively orienting the camera to frame actors for cinematographic filmmaking. Accurate 3D reconstruction requires diverse views, but these views are not always available, so for our third challenge we make the most of views from casual video for accurate depth estimation and mesh reconstruction."
  },
  {
    "date": "2022-12-13",
    "time": "2pm",
    "title": "Tracking Any Pixel in a Video",
    "speaker": "Adam Harley",
    "affiliation": "Stanford University",
    "location": "online",
    "abstract": "Tracking pixels in videos is typically studied as an optical flow estimation problem, where every pixel is described with a displacement vector that locates it in the next frame. Even though wider temporal context is freely available, prior efforts to take this into account have yielded only small gains over 2-frame methods. In this talk, I will present our methods for re-attacking pixel-level motion estimation, based on the idea of treating pixels like \"particles\". In this approach, we assume from the outset that pixels have long-range trajectories, and may change appearance over the course of tracking—much like tiny objects. Instead of producing dense flow fields for pairs of frames, our models produce sparse motion fields which travel across dozens of frames. I will demonstrate the advantages of our particle-based methods over optical flow and feature-matching methods, and show new state-of-the-art results for tracking arbitrary pixels across occlusions."
  },
  {
    "date": "2022-11-22",
    "time": "2pm",
    "title": "How does textual knowledge break the limitations of the current paradigm of multimodal video understanding and reasoning?",
    "speaker": "Xudong Lin",
    "affiliation": "Columbia University",
    "location": "online",
    "abstract": "Our real life is an ongoing multimodal video that involves multiple modalities like video, audio, and text. Conventional multimodal video understanding and reasoning methods rely on a three-stage paradigm to build an AI agent that understands multiple modalities and further reason based on it: modality-specific pretraining for feature extractors, multimodal pretext training for the ability of fuse information from different modalities, fine-tuning on multimodal downstream tasks. However, this paradigm is greatly limited by the fact that: modality-specific pretraining is limited by supervised training or low-quality weak supervision; multimodal pretext training usually requires millions of image/video-text pairs and huge computation resources. In this talk, we will introduce our latest research on how to break these two limitations of the existing paradigm for multimodal video understanding and reasoning, with the help of rich knowledge from either textual data or internal knowledge of pretrained text models."
  },
  {
    "date": "2022-11-01",
    "time": "3pm",
    "title": "Seeing the unseen Visual content recovery and creation from limited sensory data",
    "speaker": "Adriana Romero Soriano",
    "affiliation": "Meta AI & McGill University",
    "location": "online",
    "abstract": "As humans we never fully observe the world around us and yet we are able to build remarkably useful models of it from our limited sensory data. Machine learning systems are often required to operate in a similar setup, that is the one of inferring unobserved information from the observed one. For example, when inferring 3D shape from a single view image of an object, when reconstructing high fidelity MR images from a subset of frequency measurements, or when modelling a data distribution from a limited set of data points. These partial observations naturally induce data uncertainty, which may hinder the quality of the model predictions. In this talk, I will present our recent work in content recovery and creation from limited sensory data, which leverages active acquisition strategies and user guidance to improve the model outcomes. Finally, I will briefly present the findings of a systematic assessment of potential vulnerabilities and fairness risks of the models we develop."
  },
  {
    "date": "2022-10-20",
    "time": "3pm",
    "title": "Is Classification All You Need for Computer Vision?",
    "speaker": "Angela Yao",
    "affiliation": "National University of Singapore",
    "location": "OCC(1.11), WMB",
    "abstract": "Classification and regression are two fundamental tasks of machine learning. The choice between the two usually depends on the categorical or continuous nature of the target output. Curiously, in computer vision, specifically with deep learning, regression-type problems such as depth estimation, age estimation, crowd-counting and pose estimation, often yield better performance when formulated as a classification task. The phenomenon of classification outperforming regression on inherently continuous estimation tasks naturally begs the question -- why? In this talk, I will highlight some possible causes based on some task-specific investigations for pose estimation and crowd-counting related to label accuracy and strength of supervision. I will then introduce a more general comparison  between classification and regression from a learning point of view.  Our findings suggest that the key difference lies in the learned feature spaces from the different losses used in classification versus regression.",
    "photos": [
      "2022-10-20-angela-yao-1.jpg",
      "2022-10-20-angela-yao-2.jpg"
    ]
  },
  {
    "date": "2022-09-06",
    "time": "11am",
    "title": "Hyperbolic and Hyperspherical Visual Understanding",
    "speaker": "Pascal Mettes",
    "affiliation": "University of Amsterdam",
    "location": "OCC(1.11), WMB",
    "abstract": "Visual recognition by deep learning thrives on examples but commonly ignores broader available knowledge about hierarchical relations between classes. My team focuses on the question of how to integrate hierarchical and broader inductive knowledge about categorization into deep networks. In this talk, I will dive into a few of our recent works that integrate knowledge through hyperbolic and hyperspherical geometry. As a starting point, I will shortly outline what hyperbolic geometry entails, as well as its potential for visual representation learning. I will then outline how to enable the use of hyperbolic geometry for video understanding with hierarchical prior knowledge [CVPR'20]. As a follow-up, I will discuss Hyperbolic Image Segmentation, where we generalize hyperbolic learning to the pixel level with hierarchical knowledge, which opens multiple new doors in segmentation [CVPR'22]. Beyond learning with hierarchical knowledge, I will also revisit a classical inductive bias, namely maximum separation between classes, and show that contrarily to recent literature, this inductive bias is not an optimization problem but has a closed-form hyperspherical solution [Preprint'22]. The solution takes the form of one fixed matrix and only requires a single line of code to add to your network, yet directly boosts categorization, long-tailed recognition, and open-set recognition. The talk concludes with a short overview of other related works from our team and the future potential of hyperbolic and hyperspherical learning for computer vision.",
    "photos": [
      "2022-09-06-pascal-mettes-1.jpg",
      "2022-09-06-pascal-mettes-2.jpg",
      "2022-09-06-pascal-mettes-3.jpg",
      "2022-09-06-pascal-mettes-4.jpg"
    ]
  },
  {
    "date": "2022-07-29",
    "time": "2pm",
    "title": "Visitors from KAUST",
    "speaker": "Mattia Slodan, Mengmeng Xu and Humam Alwaseel",
    "affiliation": "KAUST",
    "location": "1CS G.02",
    "abstract": "Talk 1: Humam Alwassel\nTitle: Self-Supervised Learning by Cross-Modal Audio-Video Clustering\nAbstract: Visual and audio modalities are highly correlated, yet they contain different information. Their strong correlation makes it possible to predict the semantics of one from the other with good accuracy. Their intrinsic differences make cross-modal prediction a potentially more rewarding pretext task for self-supervised learning of video and audio representations compared to within-modality learning. Based on this intuition, we propose Cross-Modal Deep Clustering (XDC), a novel self-supervised method that leverages unsupervised clustering in one modality (e.g., audio) as a supervisory signal for the other modality (e.g., video). This cross-modal supervision helps XDC utilize the semantic correlation and the differences between the two modalities. Our experiments show that XDC outperforms single-modality clustering and other multi-modal variants. XDC achieves state-of-the-art accuracy among self-supervised methods on multiple video and audio benchmarks. Most importantly, our video model pretrained on large-scale unlabeled data significantly outperforms the same model pretrained with full-supervision on ImageNet and Kinetics for action recognition on HMDB51 and UCF101. To the best of our knowledge, XDC is the first self-supervised learning method that outperforms large-scale fully-supervised pretraining for action recognition on the same architecture.\n\nTalk 2: Mattia Slodan\nTitle: Connecting Language and Video to enable Semantic Video Search\nAbstract: This talk will review the importance that video content has gained in the digital era and give an intuition about the relevance of video search systems. The Video Language Grounding (VLG) task will be proposed as a research direction for building a human-friendly language-based search algorithm able to understand the semantic content of both language and video data and reason about their interactions. We will discuss VLG-Net, a recent Deep Learning architecture that leverages Graph Neural Networks for bridging the two modalities and learning video-language fine-grained alignment. Furthermore, I will introduce MAD, a novel large-scale dataset and benchmark for the VLG task, which solves legacy datasets' shortcomings while introducing a new long-form setup, opening up new challenges and opportunities for the research community. \n\nTalk 3: Mengmeng (Frost) Xu\nTitle: End-to-End Video Encoder Pre-training for Temporal Action Localization\nAbstract: Temporal action localization (TAL) is a fundamental yet challenging task in video understanding. Existing TAL methods rely on pre-training a video encoder through action classification supervision. This results in a task discrepancy problem for the video encoder -- trained for action classification, but used for TAL. Intuitively, end-to-end model optimization is a good solution. However, this is not operable for TAL subject to the GPU memory constraints, due to the prohibitive computational cost in processing long untrimmed videos. In this talk, I will introduce a novel low-fidelity (LoFi) pre-training method and a proposal/gradient sampling method. Instead of always using the full training configurations for TAL learning, those methods reduce the mini-batch composition so that end-to-end optimization for the video encoder becomes operable under the memory conditions of a mid-range hardware budget. Crucially, these enable the gradient to flow backward through the video encoder from a TAL loss supervision, favourably solving the task discrepancy problem and providing more effective feature representations.",
    "photos": [
      "2022-07-29-kaust-visitors-1.jpg",
      "2022-07-29-kaust-visitors-2.jpg",
      "2022-07-29-kaust-visitors-3.jpg",
      "2022-07-29-kaust-visitors-4.jpg"
    ]
  },
  {
    "date": "2022-04-19",
    "time": "",
    "title": "Cross-domain Action Recognition from Multiple Information Channels",
    "speaker": "Chiara Plizzari",
    "affiliation": "",
    "location": "",
    "abstract": "Recognizing human actions from videos is one of the most critical challenges in computer vision since its infancy. An open challenge is that video analysis systems heavily rely on the environment in which the activities are recorded, which inhibits their ability to recognize actions when they are recorded in unfamiliar surroundings or in different lighting conditions. This problem is known in the literature as domain shift and has recently started to attract attention also in the egocentric action classification community. Most of the researchers in the field addressed this issue by reducing the problem to an unsupervised domain adaptation (UDA) setting, where an unlabeled set of samples from the target is available during training. However, the UDA scenario is not always realistic, because the target domain might not be known a priori or because accessing target data at training time might be costly (or plainly impossible). To this purpose, she will present a work which aims to also address the so called Domain Generalization (DG) setting, consisting in learning a representation able to generalize to any unseen domain, regardless of the possibility to access target data at training time. Taking inspiration from recent works on self-supervised audio-video processing, she will show how to solve auxiliary tasks across various information channels from videos in a way that makes the solution of such tasks consistent across information channels and gains robustness from it. Additionally, she will also focus on the possibility to use event data in combination to the standard RGB modality. Indeed, event cameras are novel bio-inspired sensors, which asynchronously capture pixel-level intensity changes in the form of Ą°eventsĄą. Due to their sensing mechanism, event cameras have little to no motion blur, a very high temporal resolution and require significantly less power and memory than traditional frame-based cameras. These characteristics make them a perfect fit to several real-world applications such as egocentric action recognition on wearable devices, where fast camera motion and limited power challenge traditional vision sensors. Finally, she will also present skeleton sequences as an alternative information stream for action recognition. She will present a work on skeleton-based action recognition, by presenting a new model to extract effective information from joint motion patterns and their correlations. In particular, she will present the Spatial¨CTemporal Transformer network, a new architecture to model dependencies between joints using the Transformer self-attention operator."
  },
  {
    "date": "2022-03-29",
    "time": "",
    "title": "Reconstructing Generic (hand-held or isolated) Objects",
    "speaker": "Shubham Tulsiani",
    "affiliation": "",
    "location": "",
    "abstract": "We observe and interact with myriad of objects in our everyday lives, from cups and bottles to hammers and tennis rackets. In this talk, I will describe two recent projects aimed at inferring the 3D structure of such generic objects from a RGB single image. Towards reconstructing hand-held objects, I will describe a method that can leverage the cues provided by hand articulation e.g. we grasp a pen differently from a bottle. By learning an implicit reconstruction network that infers pointwise SDFs conditioned on articulation-aware coordinates and pixel-aligned features, I will show that we can reconstruct arbitrary hand-held objects — going beyond the common assumption of known templates when understanding hand-object interaction. I will then focus on scaling 3D prediction to large set of categories, and show how we can learn 3D prediction without 3D supervision. While recent approaches have striven to similarly learn 3D from category-level segmented image collections, they typically learn independent category-specific models from scratch, often relying on adversarial or template-based priors to regularize learning. I will present a simpler and more scalable alternative — learning a unified model across 150 categories while using synthetic 3D data on some categories to help regularize learning for others."
  },
  {
    "date": "2022-02-22",
    "time": "12pm",
    "title": "3D object spatial mapping from videos",
    "speaker": "Kejie Li",
    "affiliation": "",
    "location": "online",
    "abstract": "Localising objects and estimating their geometry in 3D is an important step towards high-level 3D scene understanding, which has many applications in Augmented Reality and Robotics. In this talk, I will present our approaches to 3D object mapping with different focuses. Assuming a relatively simple and static environment, FroDO (CVPR 2020) is the first-of-its-kind framework to localise and reconstruct the detailed shape of multiple objects in a scene given a sequence of posed RGB video. We later developed MOLTR (RAL and ICRA 2021) to remove the assumption of a static environment. After realising data association is the bottleneck in the pipeline, we proposed ODAM (ICCV 2021) that focuses on associating object detections from different frames using an attentional graph neural network. The volume and location of objects are further refined using multi-view optimisation."
  },
  {
    "date": "2022-02-08",
    "time": "2pm",
    "title": "Image Segmentation with Semantic Equivariance for Unsupervised Adaptation and Tracking",
    "speaker": "Nikita Araslanov",
    "affiliation": "",
    "location": "online",
    "abstract": "The high accuracy of modern semantic segmentation models hinges on expensive high-quality dense annotation. Therefore, designing unsupervised objectives to learn semantic representations is of high practical relevance. This talk will focus on one principle towards this goal: semantic equivariance. The underlying idea is to exploit equivariance of the semantic maps to similarity transformations w.r.t. the input image. We will consider specific implementations and extensions of this technique in three problem domains. First, we will take a look at the unsupervised domain adaptation, where we adapt our model, trained on annotated synthetic data, to unlabelled real-world images. In the second example leveraging the equivariance, we will develop an approach to substantially improve model generalisation. In this setting, there is no target distribution available for model adaptation as before, but only a single datum from that distribution. A third example will present an unsupervised learning framework for extracting dense and semantically meaningful object-level correspondences from unlabelled videos. Here, we will exploit the equivariance to sidestep trivial solutions while learning dense semantic representations efficiently. We will highlight some of the limitations common to the discussed methods, and will conclude the presentation with an outlook on follow-up research directions."
  },
  {
    "date": "2022-01-18",
    "time": "2pm",
    "title": "Vision-language reasoning from coarse categories to fine-grained tokens using sparsely annotated and loosely aligned multimodal data",
    "speaker": "Bryan Plummer",
    "affiliation": "",
    "location": "online",
    "abstract": "A key challenge in training more discriminative vision-language models is the lack of fully supervised datasets. Only a few language annotations are made for images or videos of the nearly infinite variations that may be applicable, and many annotations may be missing or only loosely associated with their visual counterparts. In this talk I will be discussing how we can learn from these datasets, when and where we can know that language annotations are mutually exclusive to sample better negatives to create more discriminative models during training. I will also introduce novel cross-modal attention mechanisms that enables effective optimization of a contrastive loss during training. I will close out by briefly discussing some challenges in training large multimodal problems, especially as model size continues to grow."
  },
  {
    "date": "2021-12-14",
    "time": "2pm",
    "title": "Dynamic Neural Networks for Efficient Video Inference",
    "speaker": "Rameswar Panda",
    "affiliation": "",
    "location": "online",
    "abstract": "Most existing deep neural networks for video understanding rely on one-size-fits-all models, where the exact same fixed set of features are extracted for all inputs or configurations, no matter their complexity. In contrast, humans dynamically allocate time and scrutiny for perception tasks - for example, a single glimpse is sufficient to recognize most simple actions (e.g., “Sleeping”), whereas more time and attention is required to clearly understand complex ones (e.g., “Pulling two ends of something so that it gets stretched”). In this talk, I will discuss some of our recent works on dynamic neural networks, specifically designed for efficient video understanding, which can adaptively adjust computation depending on the input videos. First, I will present a method that learns to select optimal precision conditioned on the input, while taking both accuracy and efficiency into account in recognizing complex actions. Second, I will show how a similar dynamic approach can be extended to make multimodal video recognition more computationally efficient. Finally, I will conclude the talk discussing other ongoing work on efficient vision transformers and few open research problems in dynamic neural networks."
  },
  {
    "date": "2021-11-30",
    "time": "2pm",
    "title": "Detecting Actions in Videos via Graph Convolutional Networks",
    "speaker": "Chen Zhao",
    "affiliation": "",
    "location": "online",
    "abstract": "Detecting the time duration when an action happens in a video is an important and fundamental task in video understanding. It is the key problem for various applications, such as extracting highlights in sports and identifying anomaly behaviors in surveillance videos, and it is also an important subtask for other tasks such as video language grounding and video captioning. These years have witnessed its rapid progress in performance as various methods are proposed based on convolutional neural networks (CNNs). However, CNNs face some limitations when exploring the properties of videos. For example, correlations between non-consecutive frames can not be directly utilized; large variations in action temporal duration are not effectively handled. To address these challenges, we introduce graph convolutional networks (GCNs), which were previously mostly used for non-Euclidean data, to the task of temporal action detection. In this talk, I will present several methods to model video data as graphs, and to aggregate information from different parts of the video data via graph convolution. I will demonstrate how GCNs effectively model correlations between long-distance frames and lead to better detection performance, and show how GCNs enable establishing multi-scale correlations and benefit short action detection. I will also discuss the potential of our GCN models to apply to different tasks in video understanding."
  },
  {
    "date": "2021-10-19",
    "time": "2pm",
    "title": "Towards Robust Representation Learning and Beyond",
    "speaker": "Cihang Xie",
    "affiliation": "",
    "location": "online",
    "abstract": "Deep learning has transformed computer vision in the past few years. As fueled by powerful computational resources and massive amounts of data, deep networks achieve compelling, sometimes even superhuman, performance on a wide range of visual benchmarks. Nonetheless, these success stories come with bitterness---deep networks are vulnerable to adversarial examples. The existence of adversarial examples reveals that the computations performed by the current deep networks are dramatically different from those by human brains, and, on the other hand, provides opportunities for understanding and improving these models. In this talk, I will first show that the vulnerability of deep networks is a much more severe issue than we thought---the threats from adversarial examples are ubiquitous and catastrophic. Then I will discuss how to equip deep networks with robust representations for defending against adversarial examples. We approach the solution from the perspective of neural architecture design, and show incorporating architectural elements like feature-level denoisers or smooth activation functions can effectively boost model robustness. The last part of this talk will rethink the value of adversarial examples. Rather than treating adversarial examples as a threat to deep networks, we take a further step on uncovering that adversarial examples can help deep networks substantially improve their generalization ability."
  },
  {
    "date": "2021-10-05",
    "time": "2pm",
    "title": "Learning Sight, Sound, and Language from Videos",
    "speaker": "Andrew Rouditchenko",
    "affiliation": "",
    "location": "online",
    "abstract": "In this talk, I will describe our recent progress in multimodal learning from video, audio, and text. First, I will introduce a model for audio-visual learning from instructional videos which can relate spoken words and sounds to visual content. We propose a cascaded approach to learning multilingual representations by leveraging a model trained on English HowTo100M videos and applying it to Japanese cooking videos. This improves retrieval performance nearly 10x compared to training on the Japanese videos solely. Next, I will present a model for jointly learning from video, audio, and text that enforces a grouping of semantically similar instances in addition to sharing representations across different modalities. The training pipeline extends instance-level contrastive learning with a multimodal clustering step to capture semantic similarities across modalities. The resulting embedding space enables retrieval of samples across all modalities, even from unseen datasets and different domains."
  },
  {
    "date": "2021-09-21",
    "time": "3pm",
    "title": "Multimodal Learning for Creative Video Applications",
    "speaker": "Fabian Caba Heilbron",
    "affiliation": "",
    "location": "online",
    "abstract": "Watching and creating videos is a multimodal experience. To understand video, one needs to reason about the movements on screen, the meaning of a speech, and the sound of objects. In this talk, Fabian will discuss two recent works addressing inherently multimodal video problems. First, he will present novel architectures for speaker identification in videos that leverage Spatio-temporal audiovisual context. Then, he will share his quest and latest works on learning the anatomy of video editing. To conclude, he will open up the discussion with exciting frontiers in this rapidly evolving research space."
  },
  {
    "date": "2021-09-07",
    "time": "",
    "title": "InSeGAN: An Unsupervised Approach to Identical Instance Segmentation",
    "speaker": "Anoop Cherian",
    "affiliation": "",
    "location": "online",
    "abstract": "Identifying (nearly) identical instances of objects is a problem that is ubiquitous in daily life. For example, when taking a paperclip from a container, choosing an apple from a box, or removing a book from a library shelf, humans subconsciously solve this problem because we have an understanding of what the individual instances are. However, when robots are deployed for such a picking task, they need to be able to identify the instances for planning their grasp and approach. In many of these scenarios, the robot's owners often have no access to a 3D model of the object to be picked, and annotating individual instances for training can be costly, inconvenient, and unscalable. However, they may have access to collections of unlabeled images each containing multiple instances of the object, such as for example, just shaking the paperclip container. In this talk, I will introduce InSeGAN -- an unsupervised algorithm based on a 3D generative adversarial network (GAN) for segmenting instances of identical rigid objects in depth images. InSeGAN is an analysis-by-synthesis approach in which we design a novel GAN architecture to synthesize multiple-instance depth images with independent control over each instance, and which at test time can be reconfigured to produce instance segmentations for real-world depth images. To empirically validate the benefits of InSeGAN, I will showcase experiments on several synthetic and robot-collected-real-world datasets; our results outperforming several classical and very recent deep learning methods by large margins."
  },
  {
    "date": "2021-06-08",
    "time": "",
    "title": "Recent Advances in Vision-Language Pre-training",
    "speaker": "Zhe Gan",
    "affiliation": "",
    "location": "online",
    "abstract": "With the advent of models such as OpenAI CLIP and DALL-E, transformer-based vision-language pre-training has become an increasingly hot research topic. In this talk, I will share some of our recent work in this field that is published in NeurIPS 2020, ECCV 2020 and EMNLP 2020. Specifically, I will answer the following questions. First, how to perform vision-language pre-training? Second, how to understand what has been learned in the pre-trained models? Third, how to enhance the performance of pre-trained models via adversarial training? And finally, how can we extend image-text pre-training to video-text pre-training? Accordingly, I will present UNITER, VALUE, VILLA and HERO to answer these four questions. At last, I will also briefly discuss the challenges and future directions for vision-language pre-training."
  },
  {
    "date": "2021-05-18",
    "time": "",
    "title": "Deep Photometric Stereo for Non-Lambertian Surfaces",
    "speaker": "Kenneth Wong",
    "affiliation": "",
    "location": "online",
    "abstract": "In this talk, we will introduce our recently proposed deep neural networks for solving the photometric stereo problem for non-Lambertian surfaces. Traditional approaches often adopt simplified reflectance models and constrained setups to make the problem more tractable, but this greatly hinders their applications on real-world objects. We propose a deep fully convolutional network, named PS-FCN, that predicts a normal map of an object from an arbitrary number of images captured under different light directions. Compared with other learning based methods, PS-FCN does not depend on a pre-defined set of light directions and can handle multiple images in an order-agnostic manner. To tackle uncalibrated light directions, we propose a deep convolutional neural network, named LCNet, that predicts per-image light direction and intensity from both local and global features extracted from all input images. We analyze the features learned by LCNet and find they resemble attached shadows, shadings, and specular highlights, which are known to provide clues in resolving GBR ambiguity. Based on this insight, we propose a guided calibration network, named GCNet, that explicitly leverages object shape and shading information for improved lighting estimation. Experiments on synthetic and real data will be presented to demonstrate the effectiveness of our proposed networks."
  },
  {
    "date": "2021-05-04",
    "time": "",
    "title": "Unsupervised Exemplar Representations: Beyond Task-based Optimization",
    "speaker": "Aayush Bansal",
    "affiliation": "",
    "location": "online",
    "abstract": "We are tuned to think in terms of \"tasks\" in computer vision, graphics, machine learning, and robotics. Given a problem, we collect a large amount of domain-specific and task-specific data. We then get appropriate human annotations on massive datasets to enable highly-tuned optimizations based on supervised learning. I believe this setup is prohibitive and has hindered progress in the community. In this talk, I will present two unsupervised approaches that build on a simple autoencoder. In the first part of the talk, I will talk about Exemplar Autoencoders trained on an individual's voice and yet generalizes for unknown voices in different languages. I will demonstrate its application as an assistive tool for speech-impaired and multi-lingual translation. In the second part of the talk, I will talk about Video-Specific Autoencoders trained on random frames of a video without temporal information via a simple reconstruction loss. The learned representation allows us to do a wide variety of video analytic tasks such as (but not limited to) spatial and temporal super-resolution, spatial and temporal editing, video textures, average video exploration, and correspondence estimation within and across videos. Neither approach optimizes for the end task and still competes with state-of-the-art supervised methods that do task-specific optimization."
  },
  {
    "date": "2021-04-20",
    "time": "",
    "title": "Generic Event Boundary Detection: A Benchmark for Event Segmentation: Beyond Task-based Optimization",
    "speaker": "Mike Shou",
    "affiliation": "",
    "location": "online",
    "abstract": "In this talk, I will present a novel task together with a new benchmark for detecting generic, taxonomy-free event boundaries that segment a whole video into chunks. Conventional work in temporal video segmentation and action detection focuses on localizing pre-defined action categories and thus does not scale to generic videos. Cognitive Science has known since last century that humans consistently segment videos into meaningful temporal chunks. This segmentation happens naturally, without pre-defined event categories and without being explicitly asked to do so. Here, we repeat these cognitive experiments on mainstream CV datasets; with our novel annotation guideline which addresses the complexities of taxonomy-free event boundary annotation, we introduce the task of Generic Event Boundary Detection (GEBD) and the new benchmark Kinetics-GEBD. Our Kinetics-GEBD has the largest number of boundaries (e.g. 32x of ActivityNet, 8x of EPIC-Kitchens-100) which are in-the-wild, open-vocabulary, cover generic event change, and respect human perception diversity. We view GEBD as an important stepping stone towards understanding the video as a whole, and believe it has been previously neglected due to a lack of proper task definition and annotations. Through experiment and human study we demonstrate the value of the annotations. Further, we benchmark supervised and un-supervised GEBD approaches on the TAPOS dataset and our Kinetics-GEBD, together with method design explorations that suggest future directions. We release our annotations and baseline codes at CVPR'21 LOVEU Challenge: https://sites.google.com/view/loveucvpr21"
  },
  {
    "date": "2021-03-23",
    "time": "",
    "title": "Autonomous robot manipulation for planetary and terrestrial applications",
    "speaker": "Renaud Detry",
    "affiliation": "",
    "location": "online",
    "abstract": "In this talk, I will first discuss the experimental validation of autonomous robot behaviors that support the exploration of Mars' surface, lava tubes on Mars and the Moon, icy bodies and ocean worlds, and operations on orbit around the Earth. I will frame the presentation with the following questions: What new insights or limitations arise when applying algorithms to real-world data as opposed to benchmark datasets or simulations? How can we address the limitations of real-world environments—e.g., noisy or sparse data, non-i.i.d. sampling, etc.? What challenges exist at the frontiers of robotic exploration of unstructured and extreme environments? I will discuss our approach to validating autonomous machine-vision capabilities for the notional Mars Sample Return campaign, for autonomously navigating lava tubes, and for autonomously assembling modular structures on orbit. The talk will highlight the thought process that drove the decomposition of a validation need into a collection of tests conducted on off-the-shelf datasets, custom/application-specific datasets, and simulated or physical robot hardware, where each test addressed a different range of experimental parameters for sensing/actuation fidelity, breadth of environmental conditions, and breadth of jointly-tested robot functions. Next, I will present a task-oriented grasp model, that en- codes grasps that are configurationally compatible with a given task. The model consists of two independent agents: First, a geometric grasp model that computes, from a depth image, a distribution of 6D grasp poses for which the shape of the gripper matches the shape of the underlying surface. The model relies on a dictionary of geometric object parts annotated with workable gripper poses and preshape parameters. It is learned from experience via kinesthetic teaching. The second agent is a CNN-based semantic model that identifies grasp- suitable regions in a depth image, i.e., regions where a grasp will not impede the execution of the task. The semantic model allows us to encode relationships such as “grasp from the handle.” A key element of this work is to use a deep network to integrate contextual task cues, and defer the structured-output problem of gripper pose computation to an explicit (learned) geometric model. Jointly, these two models generate grasps that are mechanically fit, and that grip on the object in a way that enables the intended task."
  },
  {
    "date": "2021-02-16",
    "time": "",
    "title": "From Interacting Hands to Expressive and Interacting Humans",
    "speaker": "Dimitris Tzionas",
    "affiliation": "",
    "location": "online",
    "abstract": "A long-term goal of computer vision and artificial intelligence is to develop human-centred AI that perceives humans in their environments and helps them accomplish their tasks. For this, we need holistic 3D scene understanding, namely modelling how people and objects look, estimating their 3D shape and pose, and inferring their semantics and spatial relationships. For humans and animals this perceptual capability seems effortless, however, endowing computers with similar capabilities has proven to be hard. Fundamentally, the problem involves observing a scene through cameras, and inferring the configuration of humans and objects from images. Challenges exist at all levels of abstraction, from the ill-posed 3D inference from noisy 2D images, to the semantic interpretation of it. The talk will discuss several projects (IJCV’16, TOG’17, CVPR’19, ICCV’19, ECCV’20) that attempt to understand, formalize, and model increasingly complex cases of human-object interactions. These cases range from interacting hands to expressive and interacting whole-body humans. More specifically, the talk will present novel statistical models of the human hand and the whole body, and the usage of these models (1) to efficiently regularize 3D reconstruction from monocular 2D images and eventually (2) to build statistical models of interactions. The presented models are freely available for research purposes."
  },
  {
    "date": "2021-02-02",
    "time": "3pm",
    "title": "3D Photography and Videography",
    "speaker": "Jia-Bin Huang",
    "affiliation": "",
    "location": "online",
    "abstract": "Images and videos allow us to capture and share memorable moments of our lives. However, 2D images and videos appear flat due to the lack of depth perception. In this talk, I will present our recent efforts to overcome these limitations. Specifically, I will cover our recent work for creating compelling 3D photography, estimating consistent video depth for advanced video-based visual effects, and free-viewpoint videos. I will conclude the talk with some ongoing research and research challenges ahead."
  }
];
