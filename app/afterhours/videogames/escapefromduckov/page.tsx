'use client'

// import styles from "./page.module.css";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Keypress } from "@/components/Keypress";
// import Image from "next/image";

export default function Page() {



    return (
        <section style={{ width: "960px" }}>
            <Breadcrumbs items={[
                {
                    label: "After hours",
                    href: "/afterhours"
                },
                {
                    label: "Video games",
                    href: "/afterhours/videogames"
                },
                {
                    label: "Escape from Duckov",
                    href: "/afterhours/videogames/escapefromduckov"
                }
            ]}>
            </Breadcrumbs>
            <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* The Good, Bad, Weird */}
                <section>
                    <h2>The Good, Bad, and Weird</h2>
                    <h3>The Good</h3>

                    <h3>The Bad</h3>

                    <h3>The Weird</h3>
                </section>

                {/* Improvements */}
                <section>
                    <h2>Improvements</h2>
                </section>

                {/* Gallery */}
                <section>
                    <h2>Gallery</h2>
                </section>

                {/* Highlights */}
                <section>
                    <h2>Highlights</h2>

                    <div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores et explicabo libero fuga laudantium corporis sit, eligendi eos quisquam dolor nulla natus ullam, voluptatem aut dolores ad, ut molestiae commodi suscipit tenetur harum aliquam! Animi mollitia minus itaque hic nisi sapiente est odio recusandae, aperiam similique officia culpa exercitationem voluptate esse maxime minima? Labore odit deleniti id autem delectus harum assumenda quod corrupti esse? Incidunt natus quaerat est dicta, nihil iure cum quam, laborum minima dolore, rem inventore a ex culpa laboriosam tempore nesciunt impedit sit quas repellendus aspernatur deserunt voluptatibus. Facere dolore, fugiat totam corrupti nihil itaque error illo architecto molestiae. Tenetur, minus. Reiciendis ipsam esse totam exercitationem consectetur. Fugiat earum ad voluptatum adipisci temporibus incidunt pariatur iste ullam et rerum cupiditate accusantium, dolores, beatae modi provident quaerat impedit animi magnam molestiae quam. Cum iure dolorem qui voluptates culpa eius amet tenetur laudantium voluptatum aliquam eligendi dolorum exercitationem similique libero, quam tempora reiciendis? Quo, voluptas quibusdam neque ducimus sed tempora sint, similique soluta tempore ea, repellendus voluptatum dignissimos! Accusamus odio expedita veniam hic qui sunt, quaerat neque quasi accusantium suscipit maiores necessitatibus laborum eaque esse! Quam dicta ipsa laudantium ea ullam, eum, reprehenderit optio nesciunt error rem beatae dolorum voluptate esse explicabo. Eos doloribus tenetur explicabo quam sequi ullam, quia similique nisi! Perferendis consequuntur assumenda vitae odit temporibus iure expedita placeat sequi accusantium doloremque amet officiis odio eius, quasi quis molestiae, minima modi deserunt repudiandae veniam similique rem. Labore distinctio dolor necessitatibus architecto quod dolores velit explicabo dolorem minus.
                        </p>
                        <div>
                            <div>
                                <button onClick={() => {
                                    var a = document.getElementById('kcd1_longsword_tourney_480p') as HTMLVideoElement;
                                    if (a) {
                                        a.currentTime = 90;
                                    }
                                }}>
                                    1:30
                                </button>
                                <span>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe, rerum beatae mollitia nulla labore itaque aperiam, cum sit odio placeat impedit perspiciatis architecto voluptas consequatur sequi, at nesciunt fugit. Odit suscipit impedit molestias officiis sint possimus, deserunt, veniam provident deleniti ducimus, incidunt autem ut adipisci itaque ea perspiciatis debitis fuga ab temporibus amet? Quis facere impedit, fugiat est illum repellendus sint. Ut alias architecto incidunt quam officia cupiditate! Nisi eius nostrum tenetur aut labore laboriosam reprehenderit hic ipsa voluptas corrupti. Ipsa quos facilis laboriosam aspernatur dolores, repellat voluptatibus tempore consequatur quam voluptatem? Dicta optio dignissimos dolorem dolorum laborum quidem repudiandae.
                                </span>
                            </div>

                        </div>
                        {/* <video id="kcd1_longsword_tourney_480p" controls width="100%" disablePictureInPicture
                            poster="/personal/videogames/kcd1/kcd1_longsword_tourney_480p.jpg">
                            <source src="/personal/videogames/kcd1/kcd1_longsword_tourney_480p.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <a href="/personal/videogames/kcd1/kcd1_longsword_tourney_480p.mp4"
                            type="video/mp4"
                            download="omgitskuei_kcd1_longsword_tourney_480p.mp4">
                            Download as MP4
                        </a> */}
                    </div>

                </section>




            </section>
        </section>
    );
}
