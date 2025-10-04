<template>
  <div class="max-w-[1200px] mx-auto ">
    <div class="flex justify-between mt-16">
      <div v-for="profile in data">
        <img class="rounded-full w-[260px] h-[260px]" :src="profile.avatar_url" alt="avatar">
        <p class="pt-5 text-[18px] opacity-50">{{ profile.login }}</p>
        <button class="w-[260px] mt-2 py-1 border border-slate-300 rounded-[5px]">Edit profile</button>
      </div>
      <div>
        <div class="flex justify-between items-center">
          <p class="">Popular repositories</p>
          <p class="text-[15px] text-blue-400">Customize your pins</p>
        </div>
        <div>
          <div class="grid grid-cols-2 gap-5 pt-5 ">
            <div class="w-[450px] border rounded-[10px] p-3" v-for="res in repos">
              <div class="flex justify-between">
                <p class="text-blue-400 font-semibold">{{ res.name }}</p>
                <div class="border border-slate-200 rounded-full mr-2">
                  <p class="text-slate-400 px-2 text-[12px]">{{ res.owner.user_view_type }}</p>
                </div>
              </div>
              <div>
                <p class="pt-5 pb-1 opacity-50 text-[14px]">{{ res.language }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-between">
      <div>
        <div v-for="follow in data">
          <div class="flex gap-x-1">
            <p>{{follow.followers}}</p>
            <p>follower</p>
            <p>.</p>
            <p>{{follow.following}}</p>
            <p>following</p>
          </div>
        </div>
      </div>
      <div class="mt-5 ">
        <p class="text-[18px]">Contribution activity</p>
        <div class="flex gap-[10px] mt-4 items-center">
          <p class="font-semibold text-[16px]">October 2025</p>
          <div class="w-[450px] border border-slate-300"></div>
        </div>
        <div class="pt-6 flex gap-[4px] justify-center" v-for="profile in data">
          <p class="text-[14px]">{{ profile.login }}</p>
          <p class="text-[14px]">has no activity yet for this period</p>
        </div>
        <button class="mt-4 px-[200px] text-blue-400 border py-1">Show more activity</button>
        <p class="pt-10 text-[16px]">Seeing something unexpected? Take a look at the<span class="text-blue-400">GitHub profile guide.</span></p>
      </div>
    </div>
  </div>
</template>
<script setup>
import {ref} from "vue";
import apiMethods from "../api/useApi.js";

let data = ref([])
let repos = ref([])
const username = "Ibroximov-fx"

async function getData() {
  let get = await apiMethods.get(`/users/${username}`)
  data.value = [get.data]
}

async function getDataRes() {
  let get = await apiMethods.get(`/users/${username}/repos`)
  let sorted = get.data.sort((a, b) => b.stargazers_count - a.stargazers_count)
  repos.value = sorted.slice(0, 6)
}

getDataRes()
getData()

</script>